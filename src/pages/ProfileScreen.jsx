import React, { useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import './ProfileScreen.css';

const ProfileScreen = () => {
  const { user, updateAvatar } = useAuth();
  const fileInputRef = useRef(null);

  // Use values from Context if available, else default to mockup data
  const displayName = user.fullName || 'Marry Doe';
  const displayEmail = user.email || 'Marry@Gmail.Com';
  // Helper to extract user initials (e.g. "Marry Doe" -> "MD", "reddy" -> "R")
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  // Helper to get a stable, beautiful color hash from name
  const getAvatarColor = (name) => {
    if (!name) return '#6C25E9';
    const colors = [
      '#6C25E9', // purple
      '#EC4899', // pink
      '#3B82F6', // blue
      '#10B981', // emerald
      '#F59E0B', // amber
      '#EF4444', // red
      '#8B5CF6', // violet
      '#06B6D4'  // cyan
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="profile-container">
      {/* Header Bar */}
      <div className="profile-header">
        <h2 className="header-title">Account Settings</h2>
      </div>

      {/* Profile Details (White background card) */}
      <div className="profile-card">
        <div className="profile-info-row">
          <div className="avatar-wrapper" onClick={handleAvatarClick} style={{ cursor: 'pointer' }}>
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt={displayName} 
                className="profile-avatar"
              />
            ) : (
              <div 
                className="profile-avatar profile-avatar-placeholder" 
                style={{ backgroundColor: getAvatarColor(displayName) }}
              >
                {getInitials(displayName)}
              </div>
            )}
            <div className="camera-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
            {/* Floating tooltip pointing to camera badge */}
            <div className="change-photo-tooltip">
              change photo
            </div>
            {/* Hidden File Input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              style={{ display: 'none' }} 
              accept="image/*" 
            />
          </div>
          
          <div className="user-text-details">
            <h3 className="user-name">{displayName}</h3>
            <p className="user-email">{displayEmail}</p>
          </div>
        </div>

        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      {/* Light gray empty footer section (takes remaining height) */}
      <div className="profile-footer-space"></div>
    </div>
  );
};

export default ProfileScreen;
