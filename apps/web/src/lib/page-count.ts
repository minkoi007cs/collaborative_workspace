export function pageCount(value?: string) {
  const pages = Number(value);
  return Number.isSafeInteger(pages) ? Math.min(Math.max(pages, 1), 10) : 1;
}
