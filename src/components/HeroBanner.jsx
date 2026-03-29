import { useApp } from '../context/AppContext';

export default function HeroBanner() {
  const { setSearchOpen } = useApp();

  return (
    <section className="hero-banner" aria-label="Collection banner">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-subtitle">✦ New Season Arrivals</p>
        <h1 className="hero-title">
          Discover Your<br />
          <span className="hero-title-accent">Perfect Style</span>
        </h1>
        <p className="hero-description">
          Curated collections across clothing, jewellery &amp; electronics — crafted for every occasion.
        </p>
        <div className="hero-actions">
          <button className="hero-cta-primary" onClick={() => document.getElementById('main-products')?.scrollIntoView({ behavior: 'smooth' })}>
            Shop Now
          </button>
          <button className="hero-cta-secondary" onClick={() => setSearchOpen(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            Search Products
          </button>
        </div>
        <div className="hero-stats" aria-label="Store statistics">
          <div className="hero-stat"><strong>20+</strong><span>Products</span></div>
          <div className="hero-stat-divider" aria-hidden="true" />
          <div className="hero-stat"><strong>4</strong><span>Categories</span></div>
          <div className="hero-stat-divider" aria-hidden="true" />
          <div className="hero-stat"><strong>Free</strong><span>Shipping</span></div>
        </div>
      </div>
    </section>
  );
}
