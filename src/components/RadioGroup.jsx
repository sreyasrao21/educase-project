import React from 'react';
import './RadioGroup.css';

const RadioGroup = ({ 
  label, 
  name, 
  options = [], 
  selectedValue, 
  onChange, 
  required = false 
}) => {
  return (
    <div className="radio-group-container">
      {label && (
        <span className="radio-group-label">
          {label}
          {required && <span className="required-star">*</span>}
        </span>
      )}
      <div className="radio-options">
        {options.map((option) => (
          <label key={option} className="radio-option-label">
            <input
              type="radio"
              name={name}
              value={option}
              checked={selectedValue === option}
              onChange={() => onChange(option)}
              className="radio-input"
            />
            <span className="radio-custom-circle"></span>
            <span className="radio-text">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RadioGroup;
