function CartLine({ entry, onUpdate, onRemove }) {
  return (
    <li>
      <div className="cart-item-heading">
        <strong>{entry.name}</strong>
        <button type="button" className="text-button" onClick={() => onRemove(entry.menuItem)}>Remove</button>
      </div>
      <label>Quantity<input type="number" inputMode="numeric" min="1" value={entry.quantity} onChange={(event) => onUpdate(entry.menuItem, { quantity: Math.max(1, Number(event.target.value) || 1) })} /></label>
      <label>Special request (optional)<textarea value={entry.notes} placeholder="e.g. no onions" onChange={(event) => onUpdate(entry.menuItem, { notes: event.target.value })} /></label>
      <span>NPR {(entry.price * entry.quantity).toFixed(2)}</span>
    </li>
  );
}

export default CartLine;
