import React, { useState, useContext } from 'react';
import { AppContext } from '../Context';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const { login, signup } = useContext(AppContext);
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isSignup) {
      const success = await signup(email, password, name);
      if (success) {
        alert("Account created! Please login.");
        setIsSignup(false); 
      }
    } else {
      const userData = await login(email, password);
      
      if (userData) {
        alert("Logged in successfully!");
        if (userData.role === 'admin') {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2 style={{textAlign: 'center'}}>{isSignup ? 'Create Account' : 'Login'}</h2>
        
        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="text" 
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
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