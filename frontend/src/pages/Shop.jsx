import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import './Shop.css';

const Shop = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSort, setActiveSort] = useState('newest');

  const categories = ['All', 'Plush Toys', 'Keychains'];

  const filteredAndSortedProducts = useMemo(() => {
    let result = productsData;

    // Filter
    if (activeFilter !== 'All') {
      result = result.filter(product => product.category === activeFilter);
    }

    // Sort
    result = [...result].sort((a, b) => {
      switch (activeSort) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'newest':
        default:
          return b.id.localeCompare(a.id); // Assuming higher ID is newer
      }
    });

    return result;
  }, [activeFilter, activeSort]);

  return (
    <div className="shop-page animate-fade-in">
      <div className="shop-header">
        <div className="container">
          <h1>Shop All</h1>
          <p>Find your perfect fluffy companion</p>
        </div>
      </div>

      <div className="container shop-container">
        <aside className="shop-sidebar">
          <div className="filter-group">
            <h3><SlidersHorizontal size={18} /> Categories</h3>
            <div className="filter-options">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`filter-btn ${activeFilter === cat ? 'active' : ''} ripple`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="shop-main">
          <div className="shop-controls">
            <span className="results-count">
              Showing {filteredAndSortedProducts.length} products
            </span>
            <div className="sort-wrapper">
              <span>Sort by:</span>
              <div className="select-container">
                <select 
                  value={activeSort} 
                  onChange={(e) => setActiveSort(e.target.value)}
                  className="sort-select"
                >
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name-asc">Alphabetical (A-Z)</option>
                </select>
                <ChevronDown size={14} className="select-icon" />
              </div>
            </div>
          </div>

          {filteredAndSortedProducts.length > 0 ? (
            <div className="product-grid shop-grid">
              {filteredAndSortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No products found matching your criteria.</p>
              <button className="link-btn" onClick={() => setActiveFilter('All')}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
