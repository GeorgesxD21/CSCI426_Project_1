import React, { useContext, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../Context'; 
import StarIcon from '@mui/icons-material/Star';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const HomePage = () => {
  const { menuItems } = useContext(AppContext); 
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    if (menuItems.length > 0) {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % menuItems.length);
    }
  }, [menuItems.length]);

  const prevSlide = useCallback(() => {
    if (menuItems.length > 0) {
      setCurrentIndex((prevIndex) => (prevIndex === 0 ? menuItems.length - 1 : prevIndex - 1));
    }
  }, [menuItems.length]);

  useEffect(() => {
    if (menuItems.length === 0) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 4000); 

    return () => clearInterval(interval);
  }, [nextSlide, menuItems.length]);

  return (
    <div>
      <section 
        className="hero" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          minHeight: '400px', 
          padding: '60px 20px', 
          textAlign: 'center' ,
          backgroundColor:'#fdacac80'
        }}
      >
        <h1 style={{ fontSize: '3rem', marginBottom: '15px', color: '#b71c1c' }}>Welcome to George's RestoCafe</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '30px', color: '#444', maxWidth: '600px' }}>
          Simple ingredients, fresh flavors, delivered delicious.
        </p>
        
        <Link to="/menu">
          <button className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '1.2rem',  }}>
            View Menu
          </button>
        </Link>
      </section>

      {menuItems.length > 0 && (
        <div className="container" style={{ marginTop: '60px', textAlign: 'center' }}>
          <h2 style={{marginBottom: '30px', color: '#333'}}>Fresh From Our Kitchen</h2>
          
          <div style={{ 
            position: 'relative', 
            maxWidth: '800px', 
            width: '90%', 
            height: '450px', 
            margin: '0 auto', 
            borderRadius: '20px', 
            overflow: 'hidden', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)' 
          }}>
            
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              <img 
                src={menuItems[currentIndex].image} 
                alt={menuItems[currentIndex].name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '50%',
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
              }}></div>
            </div>

            <div style={{ 
              position: 'absolute', 
              bottom: '30px', 
              width: '100%', 
              color: 'white', 
              textAlign: 'center',
              zIndex: 2,
              padding: '0 20px'
            }}>
              <h3 style={{ margin: 0, fontSize: '2rem', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                {menuItems[currentIndex].name}
              </h3>
              <p style={{ margin: '5px 0 0 0', fontSize: '1.2rem', fontWeight: 'bold', color: '#ffcdd2' }}>
                ${menuItems[currentIndex].price}
              </p>
            </div>

            <button 
              onClick={prevSlide}
              style={{
                position: 'absolute', top: '50%', left: '20px', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)',
                border: 'none', borderRadius: '50%', 
                width: '50px', height: '50px', cursor: 'pointer', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 10, transition: 'background 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            >
              <ArrowBackIosNewIcon sx={{ fontSize: 24, color: 'white' }} />
            </button>

            <button 
              onClick={nextSlide}
              style={{
                position: 'absolute', top: '50%', right: '20px', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)',
                border: 'none', borderRadius: '50%', 
                width: '50px', height: '50px', cursor: 'pointer', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 10, transition: 'background 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            >
              <ArrowForwardIosIcon sx={{ fontSize: 24, color: 'white' }} />
            </button>
          </div>
        </div>
      )}
      
      <div className="container" style={{textAlign: 'center', marginTop: '80px'}}>
        <h2>Our Features</h2>
        <div style={{display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '40px', flexWrap: 'wrap'}}>
          <div>
            <StarIcon sx={{ fontSize: 50, color: '#d32f2f' }} />
            <h3>Quality Food</h3>
          </div>
          <div>
            <ShoppingCartIcon sx={{ fontSize: 50, color: '#d32f2f' }} />
            <h3>Easy Order</h3>
          </div>
          <div>
            <PersonIcon sx={{ fontSize: 50, color: '#d32f2f' }} />
            <h3>Friendly Staff</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
