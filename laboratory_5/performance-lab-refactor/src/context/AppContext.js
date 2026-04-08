import React, { createContext, useContext, useReducer } from 'react';

const initialState = {
  products: [
    { id: 1, name: 'Laptop',      price: 999, category: 'Electronics' },
    { id: 2, name: 'Phone',       price: 699, category: 'Electronics' },
    { id: 3, name: 'Book',        price: 29,  category: 'Education'   },
    { id: 4, name: 'Headphones',  price: 199, category: 'Electronics' },
    { id: 5, name: 'Tablet',      price: 399, category: 'Electronics' },
  ],
  cart: [],
  user: { name: 'John Doe', email: 'john@example.com' },
  searchTerm: '',
  selectedCategory: 'All',
  theme: 'light',
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] };
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
    case 'UPDATE_USER':
      return { ...state, user: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
