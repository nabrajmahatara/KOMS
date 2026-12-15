export function matchesMenuSearch(item, search) {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  return [item.name, item.description].some((text) => text?.toLowerCase().includes(query));
}
