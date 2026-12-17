// Inputs hold strings; the API wants numbers and trimmed text.
export const toMenuItemPayload = (form) => ({
  name: form.name.trim(),
  price: Number(form.price),
  category: form.category,
  description: form.description.trim(),
  prepTimeMinutes: Number(form.prepTimeMinutes || 0),
});

export const toMenuItemForm = (item) => ({
  name: item.name,
  price: String(item.price),
  category: typeof item.category === "string" ? item.category : item.category?._id || "",
  description: item.description || "",
  prepTimeMinutes: item.prepTimeMinutes ? String(item.prepTimeMinutes) : "",
});
