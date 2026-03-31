import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';

const plantsData = [
  // ── Category 1: Air-Purifying Plants ──
  {
    category: 'Air-Purifying Plants',
    plants: [
      { name: 'Snake Plant', cost: '$15.00', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e0268?w=400&q=80' },
      { name: 'Peace Lily', cost: '$18.00', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
      { name: 'Spider Plant', cost: '$12.00', image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=80' },
      { name: 'Aloe Vera', cost: '$10.00', image: 'https://images.unsplash.com/photo-1567436975-9e57de6ade4d?w=400&q=80' },
      { name: 'Boston Fern', cost: '$14.00', image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400&q=80' },
      { name: 'Rubber Plant', cost: '$22.00', image: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=400&q=80' },
    ],
  },
  // ── Category 2: Aromatic Plants ──
  {
    category: 'Aromatic Plants',
    plants: [
      { name: 'Lavender', cost: '$13.00', image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=400&q=80' },
      { name: 'Rosemary', cost: '$11.00', image: 'https://images.unsplash.com/photo-1515586838455-8b6d2e44f6d9?w=400&q=80' },
      { name: 'Jasmine', cost: '$16.00', image: 'https://images.unsplash.com/photo-1582910422577-9f2cd61a5f21?w=400&q=80' },
      { name: 'Mint', cost: '$8.00', image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&q=80' },
      { name: 'Lemon Balm', cost: '$9.00', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80' },
      { name: 'Basil', cost: '$7.00', image: 'https://images.unsplash.com/photo-1618375531912-867984bdfd87?w=400&q=80' },
    ],
  },
  // ── Category 3: Medicinal Plants ──
  {
    category: 'Medicinal Plants',
    plants: [
      { name: 'Echinacea', cost: '$20.00', image: 'https://images.unsplash.com/photo-1464297162577-f5295c892cf4?w=400&q=80' },
      { name: 'Chamomile', cost: '$12.00', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80' },
      { name: 'Calendula', cost: '$11.00', image: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=400&q=80' },
      { name: 'Valerian', cost: '$17.00', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80' },
      { name: 'Turmeric', cost: '$14.00', image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f6?w=400&q=80' },
      { name: 'Ginger Plant', cost: '$16.00', image: 'https://images.unsplash.com/photo-1573548842355-73bb50e50b73?w=400&q=80' },
    ],
  },
];

const Navbar = ({ onGoHome, onGoCart, onGoProducts, totalQty }) => (
  <nav className="navbar">
    <span className="navbar-brand" onClick={onGoHome}>🌿 Paradise Nursery</span>
    <ul className="navbar-links">
      <li><button onClick={onGoHome}>Home</button></li>
      <li><button onClick={onGoProducts}>Plants</button></li>
      <li>
        <div className="cart-icon-wrap" onClick={onGoCart}>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM5.45 5H21l-2.18 10H7.36L5.45 5zm-.9-2H2v2h1.73l3.48 16h12.04l.75-3.45H6.1L4.55 3z"/>
          </svg>
          {totalQty > 0 && <span className="cart-count">{totalQty}</span>}
        </div>
      </li>
    </ul>
  </nav>
);

const ProductList = ({ onGoHome, onGoCart, onGoProducts }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [addedItems, setAddedItems] = useState({});

  const calculateTotalQuantity = () => {
    return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems(prev => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div>
      <Navbar
        onGoHome={onGoHome}
        onGoCart={onGoCart}
        onGoProducts={onGoProducts}
        totalQty={calculateTotalQuantity()}
      />
      <div className="product-page">
        {plantsData.map((section) => (
          <div key={section.category} className="category-section">
            <h2 className="category-title">{section.category}</h2>
            <div className="plants-grid">
              {section.plants.map((plant) => (
                <div key={plant.name} className="plant-card">
                  <img src={plant.image} alt={plant.name} />
                  <div className="plant-card-body">
                    <div className="plant-name">{plant.name}</div>
                    <div className="plant-cost">{plant.cost}</div>
                    <button
                      className="add-to-cart-btn"
                      disabled={!!addedItems[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedItems[plant.name] ? 'Added to Cart ✓' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
