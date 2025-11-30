import React from 'react';
import { Link } from 'react-router-dom';
import StarIcon from '@mui/icons-material/Star';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import PersonIcon from '@mui/icons-material/Person';

const HomePage = () => {
  return (
    <div>
      <section className="intro">
        <h1>Welcome to George's Resto-Cafe</h1>
        <p>Simple, Fresh, Delicious.</p>
        
        <Link to="/menu">
          <button className="btn btn-primary">View Menu</button>
        </Link>
      </section>
      
      <div className="container" style={{textAlign: 'center'}}>
        <h2>Our Features</h2>
        <div style={{display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '30px'}}>
          <div>
            <StarIcon sx={{ fontSize: 40, color: '#d32f2f' }} />
            <h3>Quality Food</h3>
          </div>
          <div>
            <EmojiEmotionsIcon sx={{ fontSize: 40, color: '#d32f2f' }} />
            <h3>Unforgettable Experience</h3>
          </div>
          <div>
            <PersonIcon sx={{ fontSize: 40, color: '#d32f2f' }} />
            <h3>Friendly Staff</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;