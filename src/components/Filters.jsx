import { useState } from 'react';

const CATEGORIES = ['All', "men's clothing", "women's clothing", 'jewelery', 'electronics'];
const PRICE_RANGES = [
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 – $100', min: 25, max: 100 },
  { label: '$100 – $300', min: 100, max: 300 },
  { label: 'Over $300', min: 300, max: Infinity },
];
const RATINGS = [4, 3, 2];

const CAT_ICONS = {
  'All': '◈',
  "men's clothing": '👔',
  "women's clothing": '👗',
  'jewelery': '💎',
  'electronics': '⚡',
};

export default function Filters({ activeCategory, onCategoryChange, activePriceRange, onPriceChange, activeRating, onRatingChange, onReset }) {
  const [open, setOpen] = useState({ category: true, price: true, rating: true });
  const toggle = (k) => setOpen((p) => ({ ...p, [k]: !p[k] }));

  const hasActive = activeCategory !== 'All' || activePriceRange || activeRating;

  return (
    <aside className="filters-panel" aria-label="Product filters">
      <div className="filters-header">
        <h2 className="filters-title">Filters</h2>
        {hasActive && (
          <button className="filters-reset" onClick={onReset} aria-label="Reset all filters">
            Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div className="filter-group">
        <button className="filter-group-toggle" onClick={() => toggle('category')} aria-expanded={open.category}>
          <span>Category</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" style={{ transform: open.category ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        {open.category && (
          <ul className="filter-options" role="list">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  className={`filter-option ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => onCategoryChange(cat)}
                  aria-pressed={activeCategory === cat}
                >
                  <span className="filter-option-icon" aria-hidden="true">{CAT_ICONS[cat]}</span>
                  {cat === 'All' ? 'All Products' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Price */}
      <div className="filter-group">
        <button className="filter-group-toggle" onClick={() => toggle('price')} aria-expanded={open.price}>
          <span>Price Range</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" style={{ transform: open.price ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        {open.price && (
          <ul className="filter-options" role="list">
            {PRICE_RANGES.map((range) => (
              <li key={range.label}>
                <button
                  className={`filter-option ${activePriceRange?.label === range.label ? 'active' : ''}`}
                  onClick={() => onPriceChange(activePriceRange?.label === range.label ? null : range)}
                  aria-pressed={activePriceRange?.label === range.label}
                >
                  {range.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Rating */}
      <div className="filter-group">
        <button className="filter-group-toggle" onClick={() => toggle('rating')} aria-expanded={open.rating}>
          <span>Min. Rating</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" style={{ transform: open.rating ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        {open.rating && (
          <ul className="filter-options" role="list">
            {RATINGS.map((r) => (
              <li key={r}>
                <button
                  className={`filter-option filter-option--rating ${activeRating === r ? 'active' : ''}`}
                  onClick={() => onRatingChange(activeRating === r ? null : r)}
                  aria-pressed={activeRating === r}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={i < r ? 'star filled' : 'star'} aria-hidden="true">★</span>
                  ))}
                  <span>& up</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
