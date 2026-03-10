import React, { useState, useEffect } from 'react';
import './App.css';
import products from './data/products';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';

// Main App Component
// Manages state for search term and selected category
// Filters products based on both search term and category

function App() {
  // useState hooks for managing application state
  const [searchTerm, setSearchTerm] = useState('');      // Current search input
  const [selectedCategory, setSelectedCategory] = useState('All'); // Current category filter
  const [showScrollTop, setShowScrollTop] = useState(false); // Scroll indicator visibility

  // Filter products based on search term AND selected category
  // - Search is case-insensitive
  // - Filters by product name
  // - Also filters by selected category (if not "All")
  const filteredProducts = products.filter((product) => {
    // Check if product name contains the search term (case-insensitive)
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Check if product matches selected category (or if "All" is selected)
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
    // Return true only if both conditions are met
    return matchesSearch && matchesCategory;
  });

  // Calculate stats
  const totalProducts = products.length;
  const filteredCount = filteredProducts.length;

  // Scroll event listener for scroll indicator
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <header className="app-header">
            <h1>Product Search & Filter</h1>
            <p>Discover amazing products from our curated collection</p>
          </header>
        </div>
      </section>

      {/* Main Container */}
      <div className="app-container">
        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-number">{totalProducts}</span>
            <span className="stat-label">Total Products</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{filteredCount}</span>
            <span className="stat-label">Showing</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">4.9</span>
            <span className="stat-label">Rating</span>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="filters-section">
          <SearchBar 
            searchTerm={searchTerm} 
            onSearchChange={setSearchTerm} 
          />
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onCategoryChange={setSelectedCategory} 
          />
        </div>

        {/* Product Display Section */}
        <ProductList products={filteredProducts} />
      </div>

      {/* Scroll to Top Button */}
      <div 
        className={`scroll-indicator ${showScrollTop ? 'visible' : ''}`} 
        onClick={scrollToTop}
      ></div>
    </div>
  );
}

export default App;

