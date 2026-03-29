import { useApp } from '../context/AppContext';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQty, cartTotal } = useApp();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  if (!cartOpen) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={() => setCartOpen(false)} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="drawer-header">
          <div className="drawer-header-left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <h2 className="drawer-title">Your Cart</h2>
            {count > 0 && <span className="drawer-count">{count}</span>}
          </div>
          <button className="drawer-close" onClick={() => setCartOpen(false)} aria-label="Close cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="drawer-empty">
            <div className="drawer-empty-icon" aria-hidden="true">🛒</div>
            <p className="drawer-empty-title">Your cart is empty</p>
            <p className="drawer-empty-sub">Add some products to get started</p>
            <button className="drawer-empty-btn" onClick={() => setCartOpen(false)}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <ul className="drawer-list" role="list">
              {cart.map((item) => (
                <li key={item.id} className="drawer-item">
                  <div className="drawer-item-img-wrap">
                    <img src={item.image} alt={item.title} className="drawer-item-img" width="72" height="72" />
                  </div>
                  <div className="drawer-item-info">
                    <p className="drawer-item-title">{item.title}</p>
                    <p className="drawer-item-unit-price">${item.price.toFixed(2)} each</p>
                    <div className="drawer-item-row">
                      <div className="drawer-item-qty">
                        <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease quantity">−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <p className="drawer-item-price">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  </div>
                  <button className="drawer-item-remove" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M18 6 6 18M6 6l12 12"/>
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
            <div className="drawer-footer">
              <div className="drawer-subtotal">
                <span>Subtotal</span><span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="drawer-shipping">
                <span>Shipping</span><span className="free-tag">FREE</span>
              </div>
              <div className="drawer-total">
                <span>Total</span><span>${cartTotal.toFixed(2)}</span>
              </div>
              <button className="drawer-checkout-btn">
                Checkout — ${cartTotal.toFixed(2)}
              </button>
              <button className="drawer-continue-btn" onClick={() => setCartOpen(false)}>
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
