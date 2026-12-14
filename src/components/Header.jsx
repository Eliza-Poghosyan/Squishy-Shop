import { NavLink } from 'react-router'
import { useContext } from "react"
import { CartContext } from "../context/CartContext";

function Header() {
  const { cartCount } = useContext(CartContext);
  return (
    <header className="sticky top-0 z-50 bg-teal-950 shadow-md">
      <div className="flex items-center justify-between px-25 py-5">
        <h1 className="text-emerald-200 text-2xl font-extrabold">
          SquishyShop
        </h1>
        <nav className="flex gap-6 md:gap-12 text-emerald-50 font-medium">
          <NavLink to="/" end className={({ isActive }) =>
            isActive
            ? "font-bold text-rose-400"
            : "text-amber-50 hover:text-rose-400"
            }>
            Home
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
            isActive
            ?  "font-bold text-rose-400"
            : "text-amber-50 hover:text-rose-400"
            }>
            Dashboard
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
            isActive
            ? "font-bold text-rose-400"
            : "text-amber-50 hover:text-rose-400"
            }>
            About
          </NavLink>
          <NavLink 
            to="/products"
            className={({ isActive }) =>
            isActive
            ? "font-bold text-rose-400"
            : "text-amber-50 hover:text-rose-400"
            }>
            Products
          </NavLink>
          <NavLink 
            to="/contact"
            className={({ isActive }) =>
            isActive
            ?  "font-bold text-rose-400"
            : "text-amber-50 hover:text-rose-400"
            }>
            Contact
          </NavLink>
        </nav>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
          isActive
          ?  "font-bold text-rose-400"
          : "text-amber-50 hover:text-rose-400"
          }>
          Cart: {cartCount}
        </NavLink>
      </div>
    </header>
  );
}
export default Header;