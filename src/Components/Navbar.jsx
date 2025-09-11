import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { CartContext } from "../Context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const {cartItems}=useContext(CartContext)
    const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="sticky top-0 left-0 right-0 text-2xl backdrop-blur-md bg-white/30 z-50 shadow-md ">
      <div className="max-w-7xl mx-auto px-4 flex justify-between p-3 items-center">
        <h1 className="text-2xl font-bold text-orange-400/90">EliteShop</h1>

        <ul className="hidden md:flex  space-x-6 text-gray-600  ">
          <li><NavLink to="/"className="hover:text-orange-400/90">Home</NavLink></li>
          <li><NavLink to="/product"className="hover:text-orange-400/90">Product</NavLink></li>
          <li><NavLink to="/about"className="hover:text-orange-400/90">About</NavLink></li>
          <li><NavLink to="/contactus"className="hover:text-orange-400/90">Contactus</NavLink></li>

          <NavLink to='/cart' className="relative icon cursor-pointer">
            🛒
            <span className="absolute -top-2 -right-2 bg-orange-400/90 text-white text-xs font-bold rounded-full px-2">
              {totalItems}
            </span>
          </NavLink>
        </ul>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none text-2xl"
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <ul className="flex flex-col space-y-4 bg-white/90 backdrop-blur-md shadow-md px-6 py-4 md:hidden text-gray-600 font-medium">
          <li>
            <NavLink
              to="/"
              className="link-mobile"
              onClick={() => setIsOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/product"
              className="link-mobile"
              onClick={() => setIsOpen(false)}
            >
              Product
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className="link-mobile"
              onClick={() => setIsOpen(false)}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contactus"
              className="link-mobile"
              onClick={() => setIsOpen(false)}
            >
              Contactus
            </NavLink>
          </li>

          {/* Cart Icon Mobile */}
          <NavLink to='/cart' className="relative cursor-pointer icon">
            🛒
            <span className="absolute -top-2  bg-orange-400/90 text-white text-xs font-bold rounded-full px-2">
              0
            </span>
          </NavLink>
        </ul>
      )}
    </nav>
  );
}
