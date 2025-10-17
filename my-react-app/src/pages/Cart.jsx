import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <div className="container">
      <h1>Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Continue shopping</Link></p>
      ) : (
        <>
          <div className="grid">
            {cartItems.map(item => (
              <div key={item._id} className="card">
                <img src={item.image || '/placeholder.jpg'} alt={item.name} className="product-image" />
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
                <p>Quantity: {item.qty}</p>
                <button onClick={() => removeFromCart(item._id)} className="btn btn-secondary">
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: '20px' }}>
            <h2>Total: ${totalPrice.toFixed(2)}</h2>
            <Link to="/checkout" className="btn">Proceed to Checkout</Link>
            <button onClick={clearCart} className="btn btn-secondary" style={{ marginLeft: '10px' }}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
