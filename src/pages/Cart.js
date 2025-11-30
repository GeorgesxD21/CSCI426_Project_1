import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../Context';

const CartPage = () => {
  const { cart, removeFromCart } = useContext(AppContext);
  let total = 0;
  cart.forEach((item) => {
    total += item.price;
  });

  return (
    <div className="container">
      <h2 style={{textAlign: 'center', marginBottom: '20px'}}>Your Cart</h2>
      {cart.length === 0 ? (
        <div style={{textAlign: 'center'}}>
          <p>Cart is empty</p>
          <Link to="/menu">
             <button className="btn btn-primary">Go to Menu</button>
          </Link>
        </div>
      ) : (
        <div style={{maxWidth: '600px', margin: '0 auto'}}>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <div>
                <h4>{item.name}</h4>
                <p>${item.price}</p>
              </div>
              <button onClick={() => removeFromCart(index)} style={{background: 'none', border: 'none', color: 'red', cursor: 'pointer'}}>Remove</button>
            </div>
          ))}
          <div className="cart-total">Total: ${total}</div>
        </div>
      )}
    </div>
  );
};

export default CartPage;