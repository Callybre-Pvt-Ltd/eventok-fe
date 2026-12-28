const PAGE_SIZE = 100;

/**
 * Reads every page of a list endpoint. Used where a screen filters or totals the whole
 * list, so rows past the first page must not silently disappear.
 */
export async function fetchAllPages<T>(
  fetchPage: (query: {
    page: number;
    page_size: number;
  }) => Promise<{ items: T[]; pages: number }>,
): Promise<T[]> {
  const first = await fetchPage({ page: 1, page_size: PAGE_SIZE });
  if (first.pages <= 1) return first.items;
  const rest = await Promise.all(
    Array.from({ length: first.pages - 1 }, (_, index) =>
      fetchPage({ page: index + 2, page_size: PAGE_SIZE }),
    ),
  );
  return [first, ...rest].flatMap(page => page.items);
}
