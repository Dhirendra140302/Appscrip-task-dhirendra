import { useState } from 'react';
import { useApp } from '../context/AppContext';

function StarRating({ rate, count }) {
  const stars = Math.round(rate);
  return (
    <div className="product-rating" aria-label={`${rate} out of 5, ${count} reviews`}>
      <span className="stars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < stars ? 'star filled' : 'star'}>★</span>
        ))}
      </span>
      <span className="rating-count">{rate.toFixed(1)} ({count})</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickView } = useApp();
  const [added, setAdded] = useState(false);
  const { title, price, image, category, rating } = product;
  const wishlisted = isWishlisted(product.id);
  const slugTitle = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 40);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article
      className="product-card"
      itemScope
      itemType="https://schema.org/Product"
      onClick={() => setQuickView(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setQuickView(product)}
      aria-label={`View ${title} details`}
    >
      <div className="product-image-wrap">
        <img
          src={image}
          alt={`${title} - ${category}`}
          className="product-image"
          loading="lazy"
          width="300"
          height="300"
          itemProp="image"
          data-seo-name={`${slugTitle}-${category.replace(/\s/g, '-')}.jpg`}
        />

        {/* Hover overlay */}
        <div className="card-overlay" aria-hidden="true">
          <span className="card-overlay-text">Quick View</span>
        </div>

        {/* Wishlist */}
        <button
          className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
          aria-pressed={wishlisted}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        {/* Category badge */}
        <span className="card-badge">{category}</span>
      </div>

      <div className="product-info">
        <h2 className="product-title" itemProp="name">{title}</h2>
        <StarRating rate={rating.rate} count={rating.count} />
        <div className="product-footer">
          <span className="product-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
            <meta itemProp="priceCurrency" content="USD" />
            <span itemProp="price" content={price}>${price.toFixed(2)}</span>
          </span>
          <button
            className={`add-to-cart-btn ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
            aria-label={`Add ${title} to cart`}
          >
            {added
              ? <><span>✓</span> Added</>
              : <><CartIcon /> Cart</>
            }
          </button>
        </div>
      </div>
    </article>
  );
}

function CartIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  );
}
