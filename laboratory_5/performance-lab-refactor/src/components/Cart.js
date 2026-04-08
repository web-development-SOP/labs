import React, { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import CartItem from './CartItem';

function Cart() {
  const { state, dispatch } = useApp();
  const { cart, user } = state;

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  }, [dispatch]);

  return (
    <div className="card">
      <h2>Shopping Cart</h2>
      <p>User: {user.name}</p>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              removeFromCart={removeFromCart}
            />
          ))}
          <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
            Total: ${total}
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
