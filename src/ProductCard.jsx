import React from 'react';

function ProductCard({ product, onAddToCart }) {
  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.title} style={styles.image} />
      <h3>{product.title}</h3>
      <p style={styles.price}>{product.price} сом</p>
      <button style={styles.button} onClick={() => onAddToCart(product)}>
        Добавить в корзину
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '15px',
    width: '200px',
    textAlign: 'center',
    backgroundColor: '#fff',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  image: {
    width: '100%',
    height: '140px',
    objectFit: 'cover',
    borderRadius: '6px'
  },
  price: {
    fontWeight: 'bold',
    color: '#333'
  },
  button: {
    backgroundColor: '#0070f3',
    color: '#fff',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '6px',
    cursor: 'pointer',
    marginTop: '10px'
  }
};

export default ProductCard;
