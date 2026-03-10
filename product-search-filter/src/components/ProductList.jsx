import React from 'react';
import ProductCard from './ProductCard';

// ProductList Component
// Displays the list of filtered products
// Props:
// - products: array of product objects to display

function ProductList({ products }) {
  // If no products match the filter criteria, show message
  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>No products found</p>
      </div>
    );
  }

  // Otherwise, display the list of product cards
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;

