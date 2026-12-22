// Mirrors the order rules on the server (order.controller / order.model), so the form can't build an order it will reject.
export const ITEM_NOTES_MAX_LENGTH = 200;

export function toCartQuantity(value) {
  return Math.max(1, Math.floor(Number(value)) || 1);
}
