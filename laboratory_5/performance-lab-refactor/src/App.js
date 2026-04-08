import React from 'react';
import './App.css';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import UserProfile from './components/UserProfile';

function AppContent() {
  const { state } = useApp();
  return (
    <div className={`app ${state.theme}`}>
      <Header />
      <div className="main-content">
        <ProductList />
        <div className="sidebar">
          <Cart />
          <UserProfile />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
