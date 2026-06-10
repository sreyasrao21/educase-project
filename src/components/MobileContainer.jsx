import React, { useState, useEffect } from 'react';
import './MobileContainer.css';

const MobileContainer = ({ children }) => {
  const [time, setTime] = useState('9:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours() % 12 || 12; // 12-hour format
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };

    updateTime();
    // Update every minute (aligning to the minute boundary)
    const intervalId = setInterval(updateTime, 60000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="mobile-wrapper">
      <div className="mobile-screen">
        <div className="mobile-notch" />
        <div className="mobile-status-bar">
          <span className="time">{time}</span>
          <div className="icons">
            <svg width="16" height="11" viewBox="0 0 17 11" fill="currentColor" opacity="0.85">
              <rect x="1" y="2.5" width="3" height="6" rx="0.8" />
              <rect x="5" y="1.5" width="3" height="7" rx="0.8" />
              <rect x="9" y="0.5" width="3" height="8" rx="0.8" />
            </svg>
            <svg width="14" height="11" viewBox="0 0 15 11" fill="none" opacity="0.85">
              <rect x="0.5" y="1.5" width="13" height="8" rx="2" stroke="currentColor" strokeWidth="1.2" />
              <rect x="2.5" y="3" width="8" height="5" rx="1" fill="currentColor" />
              <rect x="11.5" y="4" width="1.5" height="3" rx="0.5" fill="currentColor" />
            </svg>
          </div>
        </div>
        <div className="mobile-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MobileContainer;
