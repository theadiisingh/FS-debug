import React from 'react';

// CategoryFilter Component
// Provides category filter buttons for filtering products
// Props:
// - selectedCategory: currently selected category from parent
// - onCategoryChange: function to update selected category in parent

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  // Array of category options
  const categories = ["All", "Electronics", "Clothing", "Home"];

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;

