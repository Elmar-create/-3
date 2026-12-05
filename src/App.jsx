import React, { useState } from 'react';
import ProductCard from './ProductCard';
import Cart from './Cart';

const initialProducts = [
  {
    id: 1,
    title: 'Беспроводные наушники',
    price: 2500,
    image: 'https://unsplash.com'
  },
  {
    id: 2,
    title: 'Смарт-часы',
    price: 4200,
    image: 'https://unsplash.com'
  },
  {
    id: 3,
    title: 'Рюкзак для ноутбука',
    price: 1800,
    image: 'https://unsplash.com'
  }
];

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Интернет-магазин</h1>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {initialProducts.map((item) => (
          <ProductCard 
            key={item.id} 
            product={item} 
            onAddToCart={handleAddToCart} 
          />
        ))}
      </div>

      <Cart cartItems={cart} />
    </div>
  );
}

export default App;
