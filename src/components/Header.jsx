import { NavLink } from 'react-router'
import { useContext, useState } from "react"
import { CartContext } from "../context/CartContext";

function Header() {
  const { cartCount } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    isActive ? "font-bold text-rose-400" : "text-amber-50 hover:text-rose-400";

  const mobileLinkClass = ({ isActive }) =>
    `${linkClass({ isActive })} rounded-lg px-3 py-2 lg:px-0 lg:py-0`;

  return (
    <header className="sticky top-0 z-50 bg-teal-950 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-y-3 px-4 py-4 lg:flex-nowrap lg:px-25 lg:py-5">
        <h1 className="text-emerald-200 text-2xl font-extrabold">SquishyShop</h1>
        <div className="flex items-center gap-4 lg:contents">
          <NavLink
            to="/cart"
            className={({ isActive }) => `${linkClass({ isActive })} hidden lg:order-last lg:block`}
          >
            Cart: {cartCount}
          </NavLink>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md text-amber-50 transition-colors hover:text-rose-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`h-0.5 w-6 bg-current transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-current transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
        <nav
          id="primary-navigation"
          className={`${menuOpen ? "flex" : "hidden"} order-last w-full flex-col gap-1 border-t border-teal-800 pt-2 text-sm font-medium lg:order-none lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-12 lg:border-0 lg:pt-0 lg:text-base`}
          onClick={() => setMenuOpen(false)}
        >
          <NavLink to="/" end className={mobileLinkClass}>Home</NavLink>
          <NavLink to="/dashboard" className={mobileLinkClass}>Dashboard</NavLink>
          <NavLink to="/about" className={mobileLinkClass}>About</NavLink>
          <NavLink to="/products" className={mobileLinkClass}>Products</NavLink>
          <NavLink to="/contact" className={mobileLinkClass}>Contact</NavLink>
          <NavLink to="/cart" className={({ isActive }) => `${mobileLinkClass({ isActive })} lg:hidden`}>
            Cart: {cartCount}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
