import React from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="product-category">{product.category}</span>
      </Link>
      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="rating"><Star size={14} fill="currentColor" /> {product.rating?.rate ?? "—"} <span>({product.rating?.count ?? 0} reviews)</span></div>
        <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><button className="icon-button" onClick={() => addToCart(product)} aria-label={`Add ${product.title} to cart`}><ShoppingCart size={17} /></button></div>
      </div>
    </article>
  );
}
