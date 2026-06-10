import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import Button from '../components/Button';
import './LoginScreen.css';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    navigate('/profile');
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="login-container">
      {/* Back Arrow button */}
      <div className="back-arrow-btn" onClick={() => navigate('/')} title="Go back">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
      </div>

      <div className="login-header">
        <h1 className="login-title">Signin to your <br />PopX account</h1>
        <p className="login-subtitle">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit,
        </p>
      </div>

      <form onSubmit={handleLogin} className="login-form">
        <div className="login-fields">
          <InputField
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            required
          />
          <InputField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        <Button 
          type="submit" 
          variant="primary"
          disabled={!isFormValid}
          className="login-btn"
        >
          Login
        </Button>
      </form>
    </div>
  );
};

export default LoginScreen;
