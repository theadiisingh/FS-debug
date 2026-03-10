import React from 'react';

// ProductCard Component
// Displays individual product information in a card format
// Props:
// - product: product object containing id, name, category, and price

function ProductCard({ product }) {
  return (
    <div className="product-card">
      {/* Product Name */}
      <h3 className="product-name">{product.name}</h3>
      
      {/* Product Category */}
      <span className="product-category">{product.category}</span>
      
      {/* Product Price with Indian Rupee symbol */}
      <p className="product-price">₹{product.price.toLocaleString()}</p>
    </div>
  );
}

export default ProductCard;

