
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import CartModal from "../components/products/CartModal";
import Sidebar from "../components/Sidebar";

function Layout() {
  return (
    <>
      <Navbar />
      <CartModal />

      <div className="main-layout">
        <Sidebar />
        <Outlet />
      </div>
    </>
  );
}

export default Layout;