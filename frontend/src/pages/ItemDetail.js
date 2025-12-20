import React, { useContext } from 'react';
import { Link } from 'react-router-dom'; 
import { AppContext } from '../Context';

const ItemDetailPage = () => {
  const { addToCart, selectedItem } = useContext(AppContext);
  if (!selectedItem) {
    return (
      <div className="container" style={{textAlign: 'center', marginTop: '50px'}}>
        <h2>No Item Selected</h2>
        <p>Please go back to the menu to select an item.</p>
        <Link to="/menu">
          <button className="btn btn-primary">Go to Menu</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/menu" style={{textDecoration: 'none', color: '#666', display: 'block', marginBottom: '20px'}}>
        &larr; Back to Menu
      </Link>

      <div className="detail-container">
        <img src={selectedItem.image} alt={selectedItem.name} className="detail-image" />
        <div className="detail-info">
          <h2>{selectedItem.name}</h2>
          <p className="detail-price">${selectedItem.price}</p>
          <p>{selectedItem.description}</p>
          <button className="btn btn-primary" style={{marginTop: '20px'}} onClick={() => addToCart(selectedItem)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailPage;