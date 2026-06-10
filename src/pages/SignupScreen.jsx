import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import RadioGroup from '../components/RadioGroup';
import Button from '../components/Button';
import './SignupScreen.css';

const SignupScreen = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'Yes' // Default selection
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRadioChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      isAgency: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
    navigate('/profile');
  };

  const isFormValid = 
    formData.fullName.trim() !== '' &&
    formData.phoneNumber.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.password.trim() !== '';

  return (
    <div className="signup-container">
      {/* Back Arrow button */}
      <div className="back-arrow-btn" onClick={() => navigate('/')} title="Go back">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
      </div>

      <div className="signup-header">
        <h1 className="signup-title">Create your <br />PopX account</h1>
      </div>

      <form onSubmit={handleSubmit} className="signup-form">
        <div className="signup-fields">
          <InputField
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
            required
          />
          <InputField
            label="Phone number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
          <InputField
            label="Email address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            required
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />
          <InputField
            label="Company name"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Enter company name"
          />
          
          <RadioGroup
            label="Are you an Agency?"
            name="isAgency"
            options={['Yes', 'No']}
            selectedValue={formData.isAgency}
            onChange={handleRadioChange}
            required
          />
        </div>

        <Button 
          type="submit" 
          variant="primary"
          disabled={!isFormValid}
          className="signup-btn"
        >
          Create Account
        </Button>
      </form>
    </div>
  );
};

export default SignupScreen;
