import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, RotateCcw,
  Heart, CheckCircle2, Minus, Plus, Zap, PackageCheck
} from "lucide-react";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";

const demoReviews = [
  {
    name: "Aarav M.",
    date: "Demo review",
    rating: 5,
    title: "Good value for the price",
    body: "The product details and images are clear. This is sample review content for demonstrating the review layout.",
  },
  {
    name: "Priya S.",
    date: "Demo review",
    rating: 4,
    title: "Looks just like the listing",
    body: "A sample customer comment to show how buyer feedback can appear on a product page. It is not a verified purchase review.",
  },
  {
    name: "Rahul K.",
    date: "Demo review",
    rating: 4,
    title: "Nice product page experience",
    body: "This placeholder review is included for the project demo. Connect a real reviews database to collect genuine customer feedback.",
  },
];

function Stars({ value = 0, size = 16 }) {
  return (
    <span className="review-stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} size={size} fill={star <= Math.round(value) ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setQuantity(1);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) throw new Error("Product could not be found.");
        const data = await response.json();
        if (active) setProduct(data);
      } catch (err) {
        if (active) setError(err.message || "Unable to load this product.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProduct();
    return () => { active = false; };
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i += 1) addToCart(product);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  if (loading) return <Loading />;
  if (error || !product) {
    return (
      <div className="status-box">
        <p>{error || "Product not found."}</p>
        <Link className="secondary-button" to="/">Back to shop</Link>
      </div>
    );
  }

  const rating = Number(product.rating?.rate || 0);
  const reviewCount = Number(product.rating?.count || 0);

  return (
    <section className="details-page marketplace-details">
      <div className="detail-breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <span className="capitalize">{product.category}</span><span>/</span>
        <span className="breadcrumb-current">Product details</span>
      </div>

      <div className="marketplace-product-panel">
        <div className="marketplace-gallery">
          <div className="gallery-main-image">
            <img src={product.image} alt={product.title} />
          </div>
          <div className="gallery-caption"><CheckCircle2 size={15} /> Product image from Fake Store API</div>
        </div>

        <div className="marketplace-product-info">
          <span className="detail-category-tag">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating-row">
            <span className="rating-pill">{rating.toFixed(1)} <Star size={13} fill="currentColor" /></span>
            <span className="rating-count">{reviewCount.toLocaleString()} ratings on source API</span>
          </div>

          <div className="offer-label">Special price</div>
          <div className="detail-price-row">
            <strong>${Number(product.price).toFixed(2)}</strong>
            <span className="price-note">Price shown by demo API</span>
          </div>
          <p className="tax-note">Final price and availability are for demonstration only.</p>

          <div className="detail-highlights">
            <h3>About this product</h3>
            <p>{product.description}</p>
            <div className="detail-meta"><span>Category</span><strong className="capitalize">{product.category}</strong></div>
            <div className="detail-meta"><span>Product ID</span><strong>#{product.id}</strong></div>
            <div className="detail-meta"><span>Customer rating</span><strong>{rating.toFixed(1)} / 5</strong></div>
          </div>

          <div className="quantity-buy-row">
            <div className="detail-quantity" aria-label="Choose quantity">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity <= 1} aria-label="Decrease quantity"><Minus size={15} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(10, q + 1))} disabled={quantity >= 10} aria-label="Increase quantity"><Plus size={15} /></button>
            </div>
            <span className="quantity-hint">Quantity (max 10)</span>
          </div>

          <div className="detail-action-buttons">
            <button className="primary-button detail-cart-button" onClick={handleAddToCart}><ShoppingCart size={18} /> Add to Cart</button>
            <button className="buy-now-button" onClick={handleBuyNow}><Zap size={17} fill="currentColor" /> Buy Now</button>
          </div>

          <div className="delivery-info-list">
            <div><Truck size={19} /><span><strong>Delivery information</strong><small>Delivery options can be connected to a real service later.</small></span></div>
            <div><RotateCcw size={19} /><span><strong>Easy returns</strong><small>Demo storefront — no real order or return is created.</small></span></div>
            <div><ShieldCheck size={19} /><span><strong>Secure shopping demo</strong><small>Your cart is saved in this browser.</small></span></div>
          </div>
        </div>
      </div>

      <section className="customer-reviews-section">
        <div className="reviews-section-heading">
          <div><span className="eyebrow">CUSTOMER FEEDBACK</span><h2>Ratings &amp; Reviews</h2></div>
          <span className="demo-review-label">Sample reviews for project demo</span>
        </div>
        <div className="reviews-overview">
          <div className="overall-rating"><strong>{rating.toFixed(1)}<span>/5</span></strong><Stars value={rating} size={19} /><small>{reviewCount.toLocaleString()} ratings reported by Fake Store API</small></div>
          <div className="rating-source-note">The API supplies only an average rating and rating count. It does not provide individual customer reviews or a rating breakdown.</div>
        </div>
        <div className="review-list">
          {demoReviews.map((review, index) => (
            <article className="review-card" key={`${product.id}-${index}`}>
              <div className="review-card-top"><span className="reviewer-avatar">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><small>{review.date} · Not a verified purchase</small></div></div>
              <div className="review-card-rating"><Stars value={review.rating} size={14} /><strong>{review.title}</strong></div>
              <p>{review.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="details-bottom-link"><PackageCheck size={17} /><span>Want to keep browsing?</span><Link to="/">Continue shopping</Link></div>
    </section>
  );
}
