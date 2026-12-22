import { ITEM_NOTES_MAX_LENGTH, toCartQuantity } from "../utils/cartInput";

function CartLine({ entry, onUpdate, onRemove }) {
  return (
    <li>
      <div className="cart-item-heading">
        <strong>{entry.name}</strong>
        <button type="button" className="text-button" aria-label={`Remove ${entry.name} from your order`} onClick={() => onRemove(entry.menuItem)}>Remove</button>
      </div>
      <label>Quantity<input aria-label={`Quantity of ${entry.name}`} type="number" inputMode="numeric" min="1" step="1" value={entry.quantity} onChange={(event) => onUpdate(entry.menuItem, { quantity: toCartQuantity(event.target.value) })} /></label>
      <label>Special request (optional)<textarea aria-label={`Special request for ${entry.name} (optional)`} maxLength={ITEM_NOTES_MAX_LENGTH} value={entry.notes} placeholder="e.g. no onions" onChange={(event) => onUpdate(entry.menuItem, { notes: event.target.value })} /></label>
      <span>NPR {(entry.price * entry.quantity).toFixed(2)}</span>
    </li>
  );
}

export default CartLine;
