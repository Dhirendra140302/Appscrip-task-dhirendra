import ProductCard from './ProductCard';


function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-image" />
      <div className="skeleton-body">
        <div className="skeleton-line short" />
        <div className="skeleton-line" />
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
      </div>
    </div>
  );
}

export default function ProductGrid({ products, loading, error }) {
  if (error) {
    return (
      <div className="grid-message" role="alert">
        <p>Failed to load products. Please try again later.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="product-grid" aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="grid-message">
        <p>No products match your filters. Try adjusting them.</p>
      </div>
    );
  }

  return (
    <section aria-label="Product listing">
      <p className="results-count">{products.length} product{products.length !== 1 ? 's' : ''} found</p>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
