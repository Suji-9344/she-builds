import React, { useEffect, useMemo, useState } from "react";
import { Search, ArrowDownWideNarrow, Sparkles } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";

const API = "https://fakestoreapi.com";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    let active = true;
    async function loadStore() {
      try {
        setLoading(true);
        setError("");
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API}/products`),
          fetch(`${API}/products/categories`)
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error("The store could not be reached. Please try again.");
        const [productData, categoryData] = await Promise.all([productResponse.json(), categoryResponse.json()]);
        if (active) { setProducts(productData); setCategories(categoryData); }
      } catch (err) {
        if (active) setError(err.message || "Something went wrong.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStore();
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || product.category === category)
    );
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={15} /> THE EVERYDAY EDIT</span>
          <h1>Good finds.<br /><em>Great feeling.</em></h1>
          <p>Discover useful essentials and little things that make your day better.</p>
          <a className="primary-button" href="#products">Explore the collection <span>↗</span></a>
        </div>
        <div className="hero-art" aria-label="Shopping collection illustration">
          <div className="hero-circle"></div>
          <div className="hero-note">A little<br />something<br /><b>for you.</b></div>
          <div className="hero-bag">t<span>.</span></div>
          <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
          <span className="hero-star star-one">✳</span><span className="hero-star star-two">✦</span>
        </div>
        <div className="hero-bottom"><span>CURATED FOR YOUR DAY</span><span>01 — 04</span></div>
      </section>

      <section className="shop-section" id="products">
        <div className="section-heading">
          <div><span className="eyebrow">TAKE A LOOK AROUND</span><h2>Find your <em>favourite.</em></h2></div>
          <p>Thoughtful picks, all in one place.</p>
        </div>
        <div className="toolbar">
          <label className="search-box"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." /></label>
          <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
          <label className="sort-box"><ArrowDownWideNarrow size={17} /><select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        </div>
        {loading ? <Loading /> : error ? <div className="status-box error-box"><p>{error}</p><button className="secondary-button" onClick={() => window.location.reload()}>Try again</button></div> : (
          <>
            <div className="results-line"><span>{visibleProducts.length} products</span><span>Made for finding something lovely</span></div>
            {visibleProducts.length ? <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className="status-box"><p>No products match your search.</p><button className="secondary-button" onClick={() => { setSearch(""); setCategory("all"); }}>Clear filters</button></div>}
          </>
        )}
      </section>
    </>
  );
}
