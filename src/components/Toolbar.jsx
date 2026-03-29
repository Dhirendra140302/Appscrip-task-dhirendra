const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function Toolbar({ sortBy, onSortChange, showFilters, onToggleFilters, count }) {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <button className="filter-toggle-btn" onClick={onToggleFilters} aria-expanded={showFilters} aria-controls="filters-panel">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="4" y1="6" x2="20" y2="6"/>
            <line x1="8" y1="12" x2="20" y2="12"/>
            <line x1="12" y1="18" x2="20" y2="18"/>
          </svg>
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
        {count !== undefined && (
          <span className="toolbar-count">{count} item{count !== 1 ? 's' : ''}</span>
        )}
      </div>

      <div className="toolbar-right">
        <label htmlFor="sort-select" className="sort-label">Sort by:</label>
        <select id="sort-select" className="sort-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort products">
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
