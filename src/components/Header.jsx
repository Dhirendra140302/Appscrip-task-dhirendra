import { useState } from 'react';
import { useApp } from '../context/AppContext';

const NAV_LINKS = ['SHOP', 'STORIES', 'ABOUT', 'CONTACT US'];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } = useApp();

  return (
    <header className="site-header" role="banner">
      <div className="header-top">

        {/* Logo */}
        <a href="/" className="header-logo" aria-label="Appscrip Store home">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect width="40" height="40" rx="8" fill="#000" />
            <path d="M10 28L20 12L30 28" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 22H26" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <span className="logo-text">METTAMUSE</span>
        </a>

        {/* Desktop nav */}
        <nav className="header-nav" aria-label="Main navigation">
          <ul className="nav-list" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href="#" className="nav-link">{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>

          <button className="icon-btn icon-btn--badge" aria-label={`Wishlist (${wishlist.length} items)`} onClick={() => setWishlistOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {wishlist.length > 0 && <span className="icon-badge" aria-hidden="true">{wishlist.length}</span>}
          </button>

          <button className="icon-btn icon-btn--badge" aria-label={`Shopping cart (${cartCount} items)`} onClick={() => setCartOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {cartCount > 0 && <span className="icon-badge" aria-hidden="true">{cartCount}</span>}
          </button>

          <button className="icon-btn" aria-label="User account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </button>

          <button className="lang-btn" aria-label="Select language">ENG ▾</button>
        </div>

        {/* Hamburger */}
        <button
          className="hamburger-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`hamburger ${menuOpen ? 'open' : ''}`} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <ul role="list">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href="#" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>{link}</a>
              </li>
            ))}
          </ul>
          <div className="mobile-nav-actions">
            <button className="icon-btn" onClick={() => { setSearchOpen(true); setMenuOpen(false); }} aria-label="Search">Search</button>
            <button className="icon-btn" onClick={() => { setWishlistOpen(true); setMenuOpen(false); }} aria-label="Wishlist">Wishlist {wishlist.length > 0 && `(${wishlist.length})`}</button>
            <button className="icon-btn" onClick={() => { setCartOpen(true); setMenuOpen(false); }} aria-label="Cart">Cart {cartCount > 0 && `(${cartCount})`}</button>
          </div>
        </nav>
      )}
    </header>
  );
}
