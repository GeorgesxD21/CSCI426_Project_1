import React from 'react';

const AboutPage = () => (
  <div className="container">
    <h1 style={{textAlign: 'center', color: '#d32f2f'}}>About Us</h1>
    <div style={{textAlign: 'center', maxWidth: '700px', margin: '0 auto'}}>
      <p style={{fontSize: '18px', lineHeight: '1.6', marginTop: '20px'}}>
        We are a small local Resto-Cafe founded in 2025. We believe in serving good food to make you have a good mood
      </p>
      <img 
        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" 
        alt="Restaurant" 
        style={{width: '100%', marginTop: '20px', border: '1px solid #ddd'}}
      />
    </div>
  </div>
);

export default AboutPage;