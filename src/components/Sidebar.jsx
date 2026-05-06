
import "./Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="category-title">Categories</h2>

      <ul className="category-links">
        <li className="link">
          <Link to="/fashion">Fashion</Link>
        </li>

        <li className="link">
          <Link to="/electronics">Electronics</Link>
        </li>

        <li className="link">
          <Link to="/shoes">Shoes</Link>
        </li>

        <li className="link">
          <Link to="/grocery">Grocery</Link>
        </li>

        <li className="link">
          <Link to="/kitchen">Kitchen</Link>
        </li>

        <li className="link">
          <Link to="/toys">Toys</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;