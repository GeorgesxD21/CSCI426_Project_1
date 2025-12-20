import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../Context';

const MenuPage = () => {
  const { addToCart, setSelectedItem, menuItems } = useContext(AppContext);
  
  const [sortOrder, setSortOrder] = useState('default');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleItems = menuItems.filter(item => item.hidden === 0);

  const categories = ['All', ...new Set(visibleItems.map(item => item.category))];

  const filteredItems = visibleItems.filter(item => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.price - b.price;
    } else if (sortOrder === 'desc') {
      return b.price - a.price;
    } else {
      return 0;
    }
  });

  return (
    <div className="container">
      <h1 style={{textAlign: 'center', marginBottom: '20px'}}>Our Menu</h1>
      <div style={{
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px', 
        marginBottom: '30px',
        flexWrap: 'wrap'
      }}>
        
        <div>
           <label htmlFor="category" style={{marginRight: '10px', fontWeight: 'bold', color: '#555'}}>Category:</label>
           <select 
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                padding: '8px 12px', 
                borderRadius: '5px', 
                border: '1px solid #ccc',
                fontSize: '16px',
                cursor: 'pointer'
              }}
           >
              {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
              ))}
           </select>
        </div>
        <div>
            <label htmlFor="sort" style={{marginRight: '10px', fontWeight: 'bold', color: '#555'}}>Sort by Price:</label>
            <select 
              id="sort"
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}
              style={{
                padding: '8px 12px', 
                borderRadius: '5px', 
                border: '1px solid #ccc',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              <option value="default">Default</option>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
        </div>
      </div>

      {menuItems.length === 0 ? (
        <p style={{textAlign:'center', fontSize: '18px', color: '#666'}}>Loading menu items...</p>
      ) : (
        <div className="menu-grid">
          {sortedItems.length > 0 ? (
            sortedItems.map((item) => (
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
            ))
          ) : (
            <p style={{textAlign:'center', width: '100%', color: '#888'}}>No items found in this category.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default MenuPage;