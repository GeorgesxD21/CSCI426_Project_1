import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 
import { AppContext } from './Context';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import MenuPage from './pages/Menu';
import ContactPage from './pages/Contact';
import LoginPage from './pages/Login';
import CartPage from './pages/Cart';
import ItemDetailPage from './pages/ItemDetail';

export default function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null); 

  const addToCart = (item) => {
    setCart([...cart, item]);
    alert("Added to cart");
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleLogin = (email) => {
    setUser({ email });
    alert("Welcome " + email);
  };

  return (
    <AppContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      user, 
      handleLogin,
      selectedItem,      
      setSelectedItem    
    }}>
      <Router>
        <div className="app">
          <NavBar />
          
          <main style={{minHeight: '80vh', paddingBottom: '40px'}}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/product-detail" element={<ItemDetailPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AppContext.Provider>
  );
}