const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
};

export const formatRupees = (amount: string | number | null | undefined) =>
  `₹${Number(amount ?? 0).toLocaleString('en-IN')}`;

export const formatDate = (value: string | null | undefined) => {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-IN', DATE_FORMAT);
};

export const shortId = (id: string | null | undefined) =>
  id ? id.slice(0, 8).toUpperCase() : '—';
