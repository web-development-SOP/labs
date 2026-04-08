import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import ThemeToggle from './ThemeToggle';

function Header() {
  const { state, dispatch } = useApp();
  const { user, cart, searchTerm, selectedCategory, theme } = state;

  const randomValue = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 100000; i++) {
      result += Math.random();
    }
    return result;
  }, []);

  return (
    <header className="card">
      <h1>E-Commerce Store</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={(val) => dispatch({ type: 'SET_SEARCH', payload: val })}
        />
        <CategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={(val) => dispatch({ type: 'SET_CATEGORY', payload: val })}
        />
        <ThemeToggle
          theme={theme}
          toggleTheme={() => dispatch({ type: 'TOGGLE_THEME' })}
        />
        <div>Welcome, {user.name}! Cart: {cart.length} items</div>
        <div style={{ fontSize: '12px', opacity: 0.7 }}>
          Random: {randomValue.toFixed(2)}
        </div>
      </div>
    </header>
  );
}

export default Header;
