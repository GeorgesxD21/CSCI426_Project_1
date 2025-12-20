import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 
import { AppProvider } from './Context'; 
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import MenuPage from './pages/Menu';
import ContactPage from './pages/Contact';
import LoginPage from './pages/Login';
import CartPage from './pages/Cart';
import ItemDetailPage from './pages/ItemDetail';
import AdminDashboard from './pages/AdminDashboard'; 

export default function App() {
  return (
    <AppProvider>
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
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}