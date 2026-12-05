import React from 'react';

function Cart({ cartItems }) {
  return (
    <div style={styles.cartContainer}>
      <h2>Корзина ({cartItems.length})</h2>
      {cartItems.length === 0 ? (
        <p>Корзина пока пуста</p>
      ) : (
        <ul style={styles.list}>
          {cartItems.map((item, index) => (
            <li key={index} style={styles.listItem}>
              <span>{item.title}</span>
              <strong>{item.price} сом</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  cartContainer: {
    marginTop: '40px',
    padding: '20px',
    borderTop: '2px solid #333',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px'
  },
  list: {
    listStyle: 'none',
    padding: 0
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #eee'
  }
};

export default Cart;
