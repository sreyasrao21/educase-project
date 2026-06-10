import React from 'react';
import './InputField.css';

const InputField = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  name, 
  placeholder = '', 
  required = false 
}) => {
  return (
    <div className="input-wrapper">
      <label className="input-label">
        {label}
        {required && <span className="required-star">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="input-element"
      />
    </div>
  );
};

export default InputField;
