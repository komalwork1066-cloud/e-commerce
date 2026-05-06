
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";

const CartModal = () => {
  const { cart, showCart, setShowCart } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (!showCart) return null;

  return (
    <div className="cart-modal">
      <div className="cart-content">
        <div className="cart-header">
          <h2>Your Cart</h2>

          <button onClick={() => setShowCart(false)}>
            X
          </button>
        </div>

        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

            <h3>Total: ₹{totalPrice}</h3>
          </>
        )}
      </div>
    </div>
  );
};

export default CartModal;