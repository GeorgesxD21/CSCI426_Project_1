import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../Context';
import { MENU_ITEMS } from '../data';

const MenuPage = () => {
  const { addToCart, setSelectedItem } = useContext(AppContext);

  return (
    <div className="container">
      <h1 style={{textAlign: 'center', marginBottom: '30px'}}>Our Menu</h1>
      <div className="menu-grid">
        {MENU_ITEMS.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.image} alt={item.name} className="menu-img" />
            <div className="menu-info">
              <h3>{item.name}</h3>
              <span className="price">${item.price}</span>
              
              <div style={{display: 'flex', gap: '10px', marginTop: '10px'}}>
                <Link 
                  to="/product-detail" 
                  style={{flex: 1}}
                  onClick={() => setSelectedItem(item)}
                >
                  <button className="btn btn-outline" style={{width: '100%', marginTop: 0}}>
                    Details
                  </button>
                </Link>

                <button 
                  className="btn btn-primary" 
                  style={{flex: 1, marginTop: 0}}
                  onClick={() => addToCart(item)}
                >
                  Add
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;