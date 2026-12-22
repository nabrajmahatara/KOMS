export function matchesMenuSearch(item, search) {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  return [item.name, item.description].some((text) => text?.toLowerCase().includes(query));
}

// What to say when the chosen category and search leave nothing on screen.
export function getEmptyMenuMessage(search, categoryName) {
  const query = search.trim();
  const where = categoryName ? ` in ${categoryName}` : "";
  if (query) return `No dishes match "${query}"${where}. Try another word${categoryName ? ", or choose All dishes" : " or clear the search"}.`;
  return `There's nothing${where} right now. Try another category.`;
}
