import React from 'react';

// SearchBar Component
// Provides a search input field for filtering products by name
// Props:
// - searchTerm: current search term from parent
// - onSearchChange: function to update search term in parent

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
    </div>
  );
}

export default SearchBar;

