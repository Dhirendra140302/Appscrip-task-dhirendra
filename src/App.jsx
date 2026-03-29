import { useState, useMemo } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import Filters from './components/Filters';
import Toolbar from './components/Toolbar';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchOverlay from './components/SearchOverlay';
import QuickView from './components/QuickView';
import Toast from './components/Toast';
import { useProducts } from './hooks/useProducts';

function sortProducts(products, sortBy) {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-asc':  return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc': return sorted.sort((a, b) => b.price - a.price);
    case 'rating':     return sorted.sort((a, b) => b.rating.rate - a.rating.rate);
    case 'newest':     return sorted.sort((a, b) => b.id - a.id);
    default:           return sorted;
  }
}

function PLP() {
  const { products, loading, error } = useProducts();
  const { searchQuery, setSearchQuery } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePriceRange, setActivePriceRange] = useState(null);
  const [activeRating, setActiveRating] = useState(null);
  const [sortBy, setSortBy] = useState('recommended');
  const [showFilters, setShowFilters] = useState(true);

  const filteredProducts = useMemo(() => {
    let result = products;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (activeCategory !== 'All') result = result.filter((p) => p.category === activeCategory);
    if (activePriceRange) result = result.filter((p) => p.price >= activePriceRange.min && p.price < activePriceRange.max);
    if (activeRating) result = result.filter((p) => p.rating.rate >= activeRating);
    return sortProducts(result, sortBy);
  }, [products, searchQuery, activeCategory, activePriceRange, activeRating, sortBy]);

  const handleReset = () => {
    setActiveCategory('All');
    setActivePriceRange(null);
    setActiveRating(null);
    setSortBy('recommended');
    setSearchQuery('');
  };

  return (
    <>
      <Header />
      <SearchOverlay />
      <CartDrawer />
      <WishlistDrawer />
      <QuickView />
      <Toast />

      <main id="main-content">
        <HeroBanner />

        <div className="plp-container" id="main-products">
          {searchQuery && (
            <div className="search-results-banner">
              <span>Results for <strong>"{searchQuery}"</strong> — {filteredProducts.length} item{filteredProducts.length !== 1 ? 's' : ''}</span>
              <button className="search-results-clear" onClick={() => setSearchQuery('')}>Clear search</button>
            </div>
          )}

          <Toolbar
            sortBy={sortBy}
            onSortChange={setSortBy}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
            count={filteredProducts.length}
          />

          <div className="plp-layout">
            {showFilters && (
              <div id="filters-panel">
                <Filters
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory}
                  activePriceRange={activePriceRange}
                  onPriceChange={setActivePriceRange}
                  activeRating={activeRating}
                  onRatingChange={setActiveRating}
                  onReset={handleReset}
                />
              </div>
            )}
            <div className="plp-products">
              <ProductGrid products={filteredProducts} loading={loading} error={error} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PLP />
    </AppProvider>
  );
}
