import { ENV } from '@/config/env';

export class ApiError extends Error {
  code: string;
  status: number;
  details: Record<string, unknown>;

  constructor(
    message: string,
    code = 'UNKNOWN',
    status = 0,
    details: Record<string, unknown> = {},
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

type QueryValue = string | number | boolean | null | undefined;
type TokenProvider = (options?: {
  skipCache?: boolean;
}) => Promise<string | null>;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  query?: Record<string, QueryValue>;
  body?: unknown;
  formData?: FormData;
  auth?: boolean;
  signal?: AbortSignal;
}

interface ApiEnvelope<T> {
  data: T;
}

interface PaginatedEnvelope<T> {
  success: boolean;
  items: T[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
  /** Set by a search when these only come near what was asked for. */
  is_closest_match?: boolean;
}

interface ErrorEnvelope {
  error?: {
    code?: string;
    message?: string;
    details?: Record<string, unknown>;
  };
}

let tokenProvider: TokenProvider = async () => null;
let refreshPromise: Promise<string | null> | null = null;

const getFreshToken = async (): Promise<string | null> => {
  if (!refreshPromise) {
    refreshPromise = tokenProvider({ skipCache: true }).finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
};

export const setAuthTokenProvider = (provider: TokenProvider) => {
  tokenProvider = provider;
};

const pathWithQuery = (path: string, query?: Record<string, QueryValue>) => {
  const rooted = path.startsWith('/') ? path : `/${path}`;
  const parts = Object.entries(query ?? {})
    .filter(
      ([, value]) => value !== undefined && value !== null && value !== '',
    )
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
    );
  return parts.length ? `${rooted}?${parts.join('&')}` : rooted;
};

const buildUrl = (path: string, query?: Record<string, QueryValue>) =>
  `${ENV.apiBaseUrl.replace(/\/$/, '')}${pathWithQuery(path, query)}`;

/**
 * API answers the server already put in the page, by path. Each is used once: the first request
 * for it returns immediately, and later ones ask the API as usual.
 */
const embedded: Record<string, unknown> = (() => {
  try {
    const source = document.getElementById('page-data')?.textContent;
    return source ? (JSON.parse(source) as Record<string, unknown>) : {};
  } catch {
    return {};
  }
})();

const takeEmbedded = (path: string, options: RequestOptions): unknown => {
  if (options.auth !== false || (options.method ?? 'GET') !== 'GET') return;
  const key = pathWithQuery(path, options.query);
  const answer = embedded[key];
  delete embedded[key];
  return answer;
};

const parseBody = async (response: Response): Promise<unknown> => {
  const body = await response.text();
  if (!body) return null;
  try {
    return JSON.parse(body);
  } catch {
    return body;
  }
};

const toApiError = (payload: unknown, status: number): ApiError => {
  if (payload && typeof payload === 'object') {
    const error = (payload as ErrorEnvelope).error;
    let message = error?.message ?? 'Request failed';
    if (
      error?.details &&
      typeof error.details === 'object' &&
      'errors' in error.details &&
      Array.isArray(error.details.errors) &&
      error.details.errors.length > 0
    ) {
      const errList = error.details.errors as Array<{
        loc?: (string | number)[];
        msg?: string;
      }>;
      const formatted = errList
        .map(e => {
          const field = e.loc ? e.loc[e.loc.length - 1] : '';
          const msg = (e.msg ?? '').replace(/^Value error,\s*/i, '');
          return field ? `${field}: ${msg}` : msg;
        })
        .filter(Boolean)
        .join('; ');
      if (formatted) {
        message = formatted;
      }
    }
    return new ApiError(
      message,
      error?.code ?? 'UNKNOWN',
      status,
      error?.details ?? {},
    );
  }
  return new ApiError('Request failed', 'UNKNOWN', status);
};

const execute = async (
  path: string,
  options: RequestOptions,
  forceRefreshToken = false,
): Promise<Response> => {
  const headers: Record<string, string> = {};
  if (options.formData === undefined && options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.auth !== false) {
    const token = forceRefreshToken
      ? await getFreshToken()
      : await tokenProvider();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), ENV.requestTimeoutMs);
  try {
    return await fetch(buildUrl(path, options.query), {
      method: options.method ?? 'GET',
      headers,
      body:
        options.formData ??
        (options.body === undefined ? undefined : JSON.stringify(options.body)),
      signal: options.signal ?? controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
};

/** Normalize a transport failure so callers only ever have to handle `ApiError`. */
const toTransportError = (error: unknown): ApiError => {
  const aborted = error instanceof Error && error.name === 'AbortError';
  return new ApiError(
    aborted ? 'Request timed out' : 'Network unavailable',
    aborted ? 'TIMEOUT' : 'NETWORK_ERROR',
  );
};

/** Cold starts (Render free tier) surface as timeouts, network errors or 502/503/504. */
export const isTransientError = (error: unknown): boolean =>
  error instanceof ApiError &&
  (error.code === 'TIMEOUT' ||
    error.code === 'NETWORK_ERROR' ||
    [502, 503, 504].includes(error.status));

let warmUp: Promise<void> | null = null;

/** Fire-and-forget ping that wakes a sleeping backend before the first real request. */
export const warmUpApi = (): Promise<void> => {
  warmUp ??= fetch(buildUrl('/health'))
    .then(() => undefined)
    .catch(() => {
      warmUp = null;
    });
  return warmUp;
};

export const apiRequest = async <T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> => {
  const answer = takeEmbedded(path, options);
  if (answer !== undefined) return answer as T;

  let response: Response;
  try {
    response = await execute(path, options);
  } catch (error) {
    throw toTransportError(error);
  }

  // If 401 on an authenticated request, attempt a single refresh with skipCache: true and retry
  if (response.status === 401 && options.auth !== false) {
    try {
      const retryResponse = await execute(path, options, true);
      if (retryResponse.ok || retryResponse.status !== 401) {
        response = retryResponse;
      }
    } catch {
      // Keep original response if retry throws transport error
    }
  }

  const payload = await parseBody(response);
  if (!response.ok) throw toApiError(payload, response.status);
  if (payload && typeof payload === 'object' && 'items' in payload)
    return payload as T;
  return ((payload as ApiEnvelope<T>)?.data ?? payload) as T;
};

export const apiRequestPaginated = async <T>(
  path: string,
  options: RequestOptions = {},
): Promise<PaginatedEnvelope<T>> => {
  const answer = takeEmbedded(path, options);
  if (answer !== undefined) return answer as PaginatedEnvelope<T>;

  let response: Response;
  try {
    response = await execute(path, options);
  } catch (error) {
    throw toTransportError(error);
  }

  // If 401 on an authenticated request, attempt a single refresh with skipCache: true and retry
  if (response.status === 401 && options.auth !== false) {
    try {
      const retryResponse = await execute(path, options, true);
      if (retryResponse.ok || retryResponse.status !== 401) {
        response = retryResponse;
      }
    } catch {
      // Keep original response if retry throws transport error
    }
  }

  const payload = await parseBody(response);
  if (!response.ok) throw toApiError(payload, response.status);
  if (payload && typeof payload === 'object') {
    const root = payload as Record<string, unknown>;
    if (root.data && typeof root.data === 'object' && 'items' in root.data) {
      return root.data as PaginatedEnvelope<T>;
    }
    if ('items' in root) return payload as PaginatedEnvelope<T>;
  }
  return {
    success: true,
    items: [],
    total: 0,
    page: 1,
    page_size: 20,
    pages: 0,
  };
};

export type { PaginatedEnvelope };
