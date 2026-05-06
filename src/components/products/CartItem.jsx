
import { useCart } from "../../context/CartContext";

const CartItem = ({ item }) => {
  const {
    increaseQty,
    decreaseQty,
    removeItem,
  } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="cart-info">
        <h4>{item.name}</h4>

        <p>₹{item.price}</p>

        <div className="qty-box">
          <button onClick={() => decreaseQty(item.id)}>
            -
          </button>

          <span>{item.quantity}</span>

          <button onClick={() => increaseQty(item.id)}>
            +
          </button>
        </div>

        <button
          className="remove-btn"
          onClick={() => removeItem(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;