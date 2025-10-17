import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="card">
      <img src={product.image || '/placeholder.jpg'} alt={product.name} className="product-image" />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <p>In Stock: {product.countInStock}</p>
      <Link to={`/product/${product._id}`} className="btn">View Details</Link>
      <button onClick={handleAddToCart} className="btn" style={{ marginLeft: '10px' }}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
