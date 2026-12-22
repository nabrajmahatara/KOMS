import { getMenuImage, handleImageFallback } from "../utils/menuImage";

function MenuItemCard({ item, category, quantity, onAdd }) {
  return (
    <article className="customer-menu-item">
      <img className="customer-menu-image" src={getMenuImage(item, category)} alt="" onError={handleImageFallback} />
      <div>
        <h3>{item.name}</h3>
        {item.description && <p>{item.description}</p>}
        {item.prepTimeMinutes > 0 && <small>About {item.prepTimeMinutes} min</small>}
      </div>
      <footer>
        <strong>NPR {Number(item.price).toFixed(2)}</strong>
        <button type="button" className="button secondary" aria-label={quantity ? `Add another ${item.name}, ${quantity} in your order` : `Add ${item.name} to your order`} onClick={() => onAdd(item)}>{quantity ? `Add (${quantity})` : "Add"}</button>
      </footer>
    </article>
  );
}

export default MenuItemCard;
