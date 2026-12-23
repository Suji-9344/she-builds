import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand"><span className="brand-mark"><ShoppingBag size={20} /></span> trendora<span className="brand-dot">.</span></Link>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <a href="/#products">Shop</a>
        </nav>
        <Link to="/cart" className="cart-link" aria-label={`Shopping cart, ${itemCount} items`}>
          <ShoppingCart size={20} /><span className="cart-label">Cart</span><span className="cart-count">{itemCount}</span>
        </Link>
      </div>
    </header>
  );
}
