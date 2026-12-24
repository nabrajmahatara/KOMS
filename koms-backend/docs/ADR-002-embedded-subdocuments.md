# ADR-002: Embedded Subdocuments vs References for Order Items

## Status
Accepted

## Context
Each order in KOMS contains a list of menu items with quantities and prices. We needed to decide how to store this relationship in MongoDB:

1. **Embedded subdocuments** — store item details directly inside the order document
2. **Referenced documents** — store only ObjectId references and populate at query time
3. **Hybrid** — reference the menuItem but embed price/quantity as a snapshot

## Decision
We chose **hybrid** (option 3): each order item embeds `quantity`, `price` (snapshot at order time), and a `menuItem` reference.

```js
// Order schema items array
items: [{
  menuItem: { type: Schema.Types.ObjectId, ref: 'MenuItem' },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 }
}]
```

## Reasoning

### Why not full embedding?
- Menu items have images, descriptions, and categories that change over time
- Embedding all fields would bloat order documents unnecessarily
- Updating a menu item name would not propagate to old orders (which is desired for price, but not for display name in reports)

### Why not pure references?
- If a menu item is deleted, the order loses its data entirely
- Each order query would need a populate call, adding latency
- The price at order time must be preserved — a menu price change should not alter past orders

### Why hybrid works
- **Price integrity**: the price is snapshotted at order creation, never changes
- **Quantity is order-specific**: naturally belongs in the order
- **menuItem ref**: allows populate for display name and image when needed
- **Query performance**: most order views only need quantity and price (no populate)
- **Historical accuracy**: revenue reports use the embedded price, not the current menu price

## Consequences
- Controllers must set `items[].price` from the menu item at order creation time
- Menu item deletion does not cascade to orders (the reference becomes orphaned but price/quantity remain)
- Report aggregation pipelines can sum `items.price * items.quantity` without populating
