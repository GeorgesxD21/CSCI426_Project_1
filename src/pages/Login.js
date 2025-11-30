import React, { useState, useContext } from 'react';
import { AppContext } from '../Context';

const LoginPage = () => {
  const { handleLogin } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin(email);

  };

  return (
    <div className="container">
      <div className="form-container">
        <h2 style={{textAlign: 'center'}}>{isSignup ? 'Create Account' : 'Login'}</h2>
        
        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" required />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '15px', fontSize: '14px'}}>
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <span 
            onClick={() => setIsSignup(!isSignup)} 
            style={{color: '#d32f2f', fontWeight: 'bold', cursor: 'pointer', marginLeft: '5px'}}
          >
            {isSignup ? 'Login here' : 'Sign up here'}
          </span>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;