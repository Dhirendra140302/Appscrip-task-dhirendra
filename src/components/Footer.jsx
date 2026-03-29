

const FOOTER_LINKS = {
  'METTA MUSE': ['About Us', 'Stories', 'Artisans', 'Boutiques', 'Contact Us', 'EU Compliances Docs'],
  'QUICK LINKS': ['Orders & Shipping', 'Join/Login as a Seller', 'Payment & Pricing', 'Return & Refunds', 'FAQs', 'Privacy Policy', 'Terms & Conditions'],
  'FOLLOW US': ['Instagram', 'LinkedIn'],
};

const PAYMENT_METHODS = ['G Pay', 'Mastercard', 'PayPal', 'Amex', 'Apple Pay', 'Opay'];

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-newsletter">
        <div className="footer-inner">
          <div className="newsletter-text">
            <p className="newsletter-label">BE THE FIRST TO KNOW</p>
            <p className="newsletter-desc">Sign up for updates from metta muse.</p>
          </div>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter signup">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your e-mail..."
              className="newsletter-input"
              aria-label="Email address for newsletter"
              autoComplete="email"
            />
            <button type="submit" className="newsletter-btn">SUBSCRIBE</button>
          </form>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-inner">
          <div className="footer-brand">
            <p className="footer-logo">LOGO</p>
            <p className="footer-tagline">Currency</p>
            <p className="footer-currency">🇺🇸 USD</p>
            <p className="footer-tagline" style={{ marginTop: '1rem' }}>Social Media</p>
            <div className="social-links">
              <a href="#" aria-label="Instagram" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <nav key={heading} className="footer-nav-col" aria-label={heading}>
              <h3 className="footer-nav-heading">{heading}</h3>
              <ul role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer-nav-link">{link}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-inner footer-bottom-inner">
          <p className="copyright">Copyright © 2023 mettamuse. All rights reserved.</p>
          <div className="payment-methods" aria-label="Accepted payment methods">
            {PAYMENT_METHODS.map((method) => (
              <span key={method} className="payment-badge" aria-label={method}>{method}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
