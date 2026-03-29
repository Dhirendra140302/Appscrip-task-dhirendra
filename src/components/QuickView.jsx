import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function QuickView() {
  const { quickView, setQuickView, addToCart, toggleWishlist, isWishlisted } = useApp();
  const [added, setAdded] = useState(false);

  if (!quickView) return null;

  const { title, price, image, category, description, rating } = quickView;
  const wishlisted = isWishlisted(quickView.id);
  const stars = Math.round(rating.rate);

  const handleAdd = () => {
    addToCart(quickView);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <div className="modal-overlay" onClick={() => setQuickView(null)} aria-hidden="true" />
      <div className="modal" role="dialog" aria-modal="true" aria-label={`Quick view: ${title}`}>
        <button className="modal-close" onClick={() => setQuickView(null)} aria-label="Close quick view">✕</button>
        <div className="modal-body">
          <div className="modal-image-wrap">
            <img src={image} alt={title} className="modal-image" width="400" height="400" />
          </div>
          <div className="modal-info">
            <p className="modal-category">{category}</p>
            <h2 className="modal-title">{title}</h2>
            <div className="modal-rating" aria-label={`${rating.rate} out of 5`}>
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={i < stars ? 'star filled' : 'star'}>★</span>
              ))}
              <span className="modal-rating-count">({rating.count} reviews)</span>
            </div>
            <p className="modal-price">${price.toFixed(2)}</p>
            <p className="modal-desc">{description}</p>
            <div className="modal-actions">
              <button className={`modal-cart-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button
                className={`modal-wish-btn ${wishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(quickView)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
