import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

import {
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaSearch
} from 'react-icons/fa'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)
  const { cart } = useCart()

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-black"
        >
          ShopSphere
        </Link>

        {/* Search (Desktop) */}
        <div className="hidden md:flex items-center border rounded-full px-3 py-1 w-1/3">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-2 outline-none"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          <Link to="/" className="hover:text-gray-600">Home</Link>

          <Link to="/products" className="hover:text-gray-600">
            Products
          </Link>

          <Link to="/login" className="hover:text-gray-600">
            Login
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative">

            <FaShoppingCart size={22} />

            {
              cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                  {cart.length}
                </span>
              )
            }

          </Link>

        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {
        menuOpen && (
          <div className="md:hidden border-t px-4 py-4 flex flex-col gap-4">

            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>

            <Link to="/products" onClick={() => setMenuOpen(false)}>
              Products
            </Link>

            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>

            <Link to="/cart" onClick={() => setMenuOpen(false)}>
              Cart ({cart.length})
            </Link>

          </div>
        )
      }

    </nav>
  )
}

export default Navbar