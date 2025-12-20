import { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

  const fetchMenu = useCallback(async () => {
    try {
      console.log(`Fetching menu from: ${API_URL}/menu`);
      
      const res = await axios.get(`${API_URL}/menu`);
      setMenuItems(res.data);
    } catch (err) {
      console.error("Error fetching menu:", err);
    }
  }, [API_URL]);

  useEffect(() => {
    // Safety Check for deployment configuration
    if (window.location.hostname !== 'localhost' && API_URL.includes('localhost')) {
      console.warn("⚠️ CRITICAL WARNING: You are running on a deployed site, but the API_URL is pointing to localhost.");
      console.warn("Did you forget to set the 'REACT_APP_API_URL' environment variable in Render?");
    }
    
    fetchMenu();
  }, [fetchMenu, API_URL]);

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      setUser(res.data); 
      return res.data; 
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Login failed");
      return null;
    }
  };

  const signup = async (email, password, name) => {
    try {
      await axios.post(`${API_URL}/signup`, { email, password, name });
      return true;
    } catch (err) {
      console.error(err);
      alert("Error signing up");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    alert("Logged out");
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
    alert(`${item.name} added to cart!`);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const placeOrder = async () => {
    if (!user) return alert("Please login to place an order.");
    if (cart.length === 0) return alert("Cart is empty.");

    let total = 0;
    cart.forEach(item => total += item.price);

    try {
      await axios.post(`${API_URL}/orders`, {
        userId: user.id, 
        total: total
      });
      alert("Order placed successfully!");
      setCart([]); 
    } catch (err) {
      console.error(err);
      alert("Error placing order");
    }
  };

  return (
    <AppContext.Provider value={{ 
      cart, addToCart, removeFromCart, 
      user, login, signup, logout, 
      menuItems, fetchMenu, 
      selectedItem, setSelectedItem,
      placeOrder, API_URL 
    }}>
      {children}
    </AppContext.Provider>
  );
};
