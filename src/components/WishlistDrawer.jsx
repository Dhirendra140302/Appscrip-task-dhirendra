import { useApp } from '../context/AppContext';

export default function WishlistDrawer() {
  const { wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, addToCart } = useApp();

  if (!wishlistOpen) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={() => setWishlistOpen(false)} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Wishlist">
        <div className="drawer-header">
          <div className="drawer-header-left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <h2 className="drawer-title">Wishlist</h2>
            {wishlist.length > 0 && <span className="drawer-count">{wishlist.length}</span>}
          </div>
          <button className="drawer-close" onClick={() => setWishlistOpen(false)} aria-label="Close wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {wishlist.length === 0 ? (
          <div className="drawer-empty">
            <div className="drawer-empty-icon" aria-hidden="true">♡</div>
            <p className="drawer-empty-title">Your wishlist is empty</p>
            <p className="drawer-empty-sub">Save items you love for later</p>
            <button className="drawer-empty-btn" onClick={() => setWishlistOpen(false)}>Browse Products</button>
          </div>
        ) : (
          <>
            <ul className="drawer-list" role="list">
              {wishlist.map((item) => (
                <li key={item.id} className="drawer-item">
                  <div className="drawer-item-img-wrap">
                    <img src={item.image} alt={item.title} className="drawer-item-img" width="72" height="72" />
                  </div>
                  <div className="drawer-item-info">
                    <p className="drawer-item-title">{item.title}</p>
                    <p className="drawer-item-price">${item.price.toFixed(2)}</p>
                    <button
                      className="drawer-add-btn"
                      onClick={() => { addToCart(item); setWishlistOpen(false); }}
                    >
                      Add to Cart
                    </button>
                  </div>
                  <button className="drawer-item-remove" onClick={() => toggleWishlist(item)} aria-label={`Remove ${item.title}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M18 6 6 18M6 6l12 12"/>
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
            <div className="drawer-footer">
              <button className="drawer-checkout-btn" onClick={() => {
                wishlist.forEach(item => addToCart(item));
                setWishlistOpen(false);
              }}>
                Add All to Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
