import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AppContext } from '../Context';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user, menuItems, fetchMenu } = useContext(AppContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('menu');
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  
  const [newItem, setNewItem] = useState({ name: '', price: '', category: '', description: '', image: '' });

  const API_URL = 'http://localhost:3001/api';

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      alert("Access Denied: Admins Only");
      navigate("/");
    }
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_URL}/orders`);
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders", err);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await axios.get(`${API_URL}/messages`);
      setMessages(res.data);
    } catch (err) {
      console.error("Error fetching messages", err);
    }
  };

  useEffect(() => {
    if(activeTab === 'orders') fetchOrders();
    if(activeTab === 'messages') fetchMessages();
  }, [activeTab]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/menu`, newItem);
      alert("Item Added");
      setNewItem({ name: '', price: '', category: '', description: '', image: '' });
      fetchMenu();
    } catch (err) {
      alert("Error adding item");
    }
  };

  const handleUpdatePrice = async (id, newPrice) => {
    try {
      await axios.put(`${API_URL}/menu/${id}`, { price: newPrice });
      fetchMenu();
    } catch (err) {
      alert("Error updating price");
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await axios.put(`${API_URL}/orders/${id}`, { status: newStatus });
      alert("Order Status Updated");
      fetchOrders();
    } catch (err) {
      alert("Error updating order status");
    }
  };

  const handleToggleHidden = async (item) => {
    try {
      const newHiddenValue = item.hidden ? 0 : 1;
      await axios.put(`${API_URL}/menu/${item.id}/hidden`, { hidden: newHiddenValue });
      fetchMenu();
    } catch (err) {
      console.error(err);
      alert("Error updating visibility");
    }
  };

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.full_name}</p>

      <div style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
        <button className="btn btn-outline" onClick={() => setActiveTab('menu')}>Manage Menu</button>
        <button className="btn btn-outline" onClick={() => setActiveTab('orders')}>View Orders</button>
        <button className="btn btn-outline" onClick={() => setActiveTab('messages')}>Messages</button>
      </div>

      {activeTab === 'menu' && (
        <div>
          <h3>Add New Item</h3>
          <form onSubmit={handleAddItem} className="form-container" style={{margin: '0 0 30px 0'}}>
            <input className="form-input" placeholder="Name" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} required />
            <input className="form-input" placeholder="Price" type="number" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} required style={{marginTop: '10px'}}/>
            <input className="form-input" placeholder="Category" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} required style={{marginTop: '10px'}}/>
            <input className="form-input" placeholder="Image URL" value={newItem.image} onChange={e => setNewItem({...newItem, image: e.target.value})} required style={{marginTop: '10px'}}/>
            <textarea className="form-textarea" placeholder="Description" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} required style={{marginTop: '10px'}}></textarea>
            <button className="btn btn-primary" style={{width: '100%'}}>Add Item</button>
          </form>

          <h3>Current Menu Items</h3>
          <div style={{display: 'grid', gap: '20px'}}>
            {menuItems.map(item => (
              <div 
                key={item.id} 
                style={{
                  border: '1px solid #ccc', 
                  padding: '10px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  opacity: item.hidden ? 0.6 : 1, 
                  backgroundColor: item.hidden ? '#f9f9f9' : 'white'
                }}
              >
                <div>
                  <strong>{item.name}</strong> ({item.category})
                  {item.hidden === 1 && <span style={{color:'red', marginLeft: '10px', fontWeight: 'bold'}}>(HIDDEN)</span>}
                </div>
                
                <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                  <input 
                    type="number" 
                    defaultValue={item.price} 
                    onBlur={(e) => handleUpdatePrice(item.id, e.target.value)}
                    style={{width: '60px', padding: '5px'}}
                  />
                  
                  <button 
                    onClick={() => handleToggleHidden(item)}
                    style={{
                      padding: '5px 10px', 
                      backgroundColor: item.hidden ? 'green' : '#666', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '5px'
                    }}
                  >
                    {item.hidden ? "Unhide" : "Hide"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div>
          <h3>Orders</h3>
          {orders.map(order => (
            <div key={order.id} style={{border: '1px solid #eee', padding: '15px', marginBottom: '10px', backgroundColor: order.status === 'Completed' ? '#f0fff4' : '#fff'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <p><strong>Order ID:</strong> #{order.id}</p>
                  <p><strong>User:</strong> {order.email}</p>
                  <p><strong>Total:</strong> ${order.total}</p>
                  <p><strong>Date:</strong> {new Date(order.created_at).toLocaleString()}</p>
                  <p>
                    <strong>Status: </strong> 
                    <span style={{ color: order.status === 'Completed' ? 'green' : 'orange', fontWeight: 'bold' }}>
                      {order.status}
                    </span>
                  </p>
                </div>
                
                <div>
                  {order.status === 'Pending' ? (
                    <button 
                      className="btn btn-primary" 
                      onClick={() => handleUpdateStatus(order.id, 'Completed')}
                      style={{fontSize: '14px', padding: '5px 10px'}}
                    >
                      Mark Completed
                    </button>
                  ) : (
                    <button 
                      className="btn btn-outline" 
                      onClick={() => handleUpdateStatus(order.id, 'Pending')}
                      style={{fontSize: '14px', padding: '5px 10px'}}
                    >
                      Mark Pending
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'messages' && (
        <div>
          <h3>Messages</h3>
          {messages.map(msg => (
            <div key={msg.id} style={{border: '1px solid #eee', padding: '15px', marginBottom: '10px'}}>
              <p><strong>From:</strong> {msg.name} ({msg.email})</p>
              <p>{msg.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;