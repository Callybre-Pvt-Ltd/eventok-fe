const PAGE_SIZE = 100;
const TIMEOUT_MS = 20_000;

const apiBase = () => (process.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export async function fetchFromApi(path) {
  const response = await fetch(`${apiBase()}${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`EventOK API answered ${response.status} for ${path}`);
  }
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

const ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export const escapeMarkup = value =>
  String(value).replace(/[&<>"']/g, character => ENTITIES[character]);
