
import "./Navbar.css";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { cart, setShowCart } = useCart();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2 className="logo">ShopEasy</h2>

      <ul className="nav-Links">
        <li className="nav-link">
          <Link to="/">Home</Link>
        </li>

        <li className="nav-link">
          <Link to="/about">About</Link>
        </li>

        <li className="nav-link">
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      <Link to="/login">
        <button className="login-btn">Login</button>
      </Link>

      <button
        className="cart-btn"
        onClick={() => setShowCart(true)}
      >
        Cart ({totalItems})
      </button>
    </nav>
  );
};
export default Navbar;