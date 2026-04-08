import React, { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from './ProductCard';

function ProductList() {
  const { state, dispatch } = useApp();
  const { products, cart, searchTerm, selectedCategory } = state;

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const addToCart = useCallback((product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  }, [dispatch]);

  return (
    <div className="product-grid">
      {filteredProducts.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          isInCart={cart.some(item => item.id === product.id)}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
