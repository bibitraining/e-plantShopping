import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'products' | 'cart'

  const handleGetStarted = () => setCurrentPage('products');
  const handleGoHome = () => setCurrentPage('landing');
  const handleGoProducts = () => setCurrentPage('products');
  const handleGoCart = () => setCurrentPage('cart');
  const handleContinueShopping = () => setCurrentPage('products');

  return (
    <div>
      {currentPage === 'landing' && (
        <div className="landing-page">
          <div className="landing-content">
            <h1>🌿 Paradise Nursery</h1>
            <p>
              Bringing nature indoors — one plant at a time. Discover our curated collection
              of beautiful, healthy houseplants for every home and lifestyle.
            </p>
            <button className="get-started-btn" onClick={handleGetStarted}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {currentPage === 'products' && (
        <ProductList
          onGoHome={handleGoHome}
          onGoCart={handleGoCart}
          onGoProducts={handleGoProducts}
        />
      )}

      {currentPage === 'cart' && (
        <CartItem
          onGoHome={handleGoHome}
          onGoProducts={handleGoProducts}
          onContinueShopping={handleContinueShopping}
          onGoCart={handleGoCart}
        />
      )}
    </div>
  );
}

export default App;
