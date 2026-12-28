const PAGE_SIZE = 100;
const TIMEOUT_MS = 20_000;

const apiBase = () => (process.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(status, path) {
    super(`EventOK API answered ${status} for ${path}`);
    this.status = status;
  }
}

export async function fetchFromApi(path, timeoutMs = TIMEOUT_MS) {
  const response = await fetch(`${apiBase()}${path}`, {
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new ApiError(response.status, path);
  return (await response.json()).data;
}

export async function fetchAll(path) {
  const pageUrl = page => `${path}?page=${page}&page_size=${PAGE_SIZE}`;
  const first = await fetchFromApi(pageUrl(1));
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.pages - 1) }, (_, index) =>
      fetchFromApi(pageUrl(index + 2)),
    ),
  );
  return [first, ...rest].flatMap(page => page.items);
}

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** What a customer pays, as the web app shows it. */
export const priceOf = item =>
  Number(item.customer_price) || Number(item.starting_price ?? item.price) || 0;
export const formatPrice = amount => rupees.format(amount);
