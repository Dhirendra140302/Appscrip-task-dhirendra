import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

const SUGGESTIONS = ["men's clothing", "women's clothing", 'jewellery', 'electronics', 'jacket', 'backpack', 'gold'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, searchQuery, setSearchQuery } = useApp();
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 60);
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  if (!searchOpen) return null;

  const handleSuggestion = (s) => {
    setSearchQuery(s);
    setSearchOpen(false);
  };

  return (
    <>
      <div className="drawer-overlay search-overlay-bg" onClick={() => setSearchOpen(false)} aria-hidden="true" />
      <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search products">
        <div className="search-inner">
          <div className="search-box">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              ref={inputRef}
              type="search"
              className="search-input"
              placeholder="Search products, categories…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') setSearchOpen(false); }}
              aria-label="Search products"
            />
            {searchQuery
              ? <button className="search-clear" onClick={() => setSearchQuery('')} aria-label="Clear">✕</button>
              : null
            }
          </div>

          <div className="search-suggestions">
            <p className="search-suggestions-label">Popular searches</p>
            <div className="search-chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} className={`search-chip ${searchQuery === s ? 'active' : ''}`} onClick={() => handleSuggestion(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button className="search-close-btn" onClick={() => setSearchOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
            Close
          </button>
        </div>
      </div>
    </>
  );
}
