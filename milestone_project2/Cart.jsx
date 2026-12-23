import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total, clearCart } = useCart();
  if (!cart.length) return (
    <section className="empty-cart">
      <div className="empty-icon"><ShoppingBag size={34} /></div>
      <span className="eyebrow">YOUR BAG IS WAITING</span>
      <h1>Nothing here <em>just yet.</em></h1>
      <p>When you find something you love, add it to your bag.</p>
      <Link to="/" className="primary-button">Continue shopping <span>↗</span></Link>
    </section>
  );

  return (
    <section className="cart-page">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Continue shopping</Link>
      <div className="cart-heading"><div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping <em>bag.</em></h1></div><span>{cart.reduce((sum, item) => sum + item.quantity, 0)} items</span></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-image"><img src={item.image} alt={item.title} /></div>
              <div className="cart-item-info"><span className="item-category">{item.category}</span><h3>{item.title}</h3><strong>${item.price.toFixed(2)}</strong>
                <div className="quantity-control"><button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity"><Minus size={14} /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity"><Plus size={14} /></button></div>
              </div>
              <div className="cart-item-end"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`}><Trash2 size={17} /></button></div>
            </article>
          ))}
        </div>
        <aside className="order-summary"><span className="eyebrow">THE TOTAL</span><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><span>${total.toFixed(2)}</span></div><div className="summary-row"><span>Shipping</span><span className="free-text">FREE</span></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="primary-button checkout-button" onClick={() => window.alert("Thank you! Checkout is a demo feature for this project.")}>Continue to checkout <span>→</span></button><button className="clear-button" onClick={clearCart}>Clear bag</button><p className="summary-note">Checkout is a demonstration. No payment will be collected.</p></aside>
      </div>
    </section>
  );
}
