import React, { useMemo } from 'react';

function ProductCard({ product, isInCart, addToCart }) {
  const calculatedValue = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 10000; i++) {
      result += product.price * Math.random();
    }
    return result;
  }, [product.price]);

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <p style={{ fontSize: '10px', opacity: 0.5 }}>
        Calc: {calculatedValue.toFixed(2)}
      </p>
      <button
        onClick={() => addToCart(product)}
        disabled={isInCart}
      >
        {isInCart ? 'In Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}

export default React.memo(ProductCard);
