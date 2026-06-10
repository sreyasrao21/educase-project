import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Default fallback values matching the mockup design
  const [user, setUser] = useState({
    fullName: 'Marry Doe',
    email: 'Marry@Gmail.Com',
    phoneNumber: '9876543210',
    companyName: 'PopX Agency',
    isAgency: 'Yes', // 'Yes' or 'No'
    avatar: null // base64 URL or custom file URL
  });

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signup = (userData) => {
    setUser({
      fullName: userData.fullName || 'Marry Doe',
      email: userData.email || 'Marry@Gmail.Com',
      phoneNumber: userData.phoneNumber || '9876543210',
      companyName: userData.companyName || '',
      isAgency: userData.isAgency || 'Yes',
      avatar: null
    });
    setIsAuthenticated(true);
  };

  const login = (email, password) => {
    setUser(prev => ({
      ...prev,
      email: email || prev.email
    }));
    setIsAuthenticated(true);
  };

  const updateAvatar = (avatarDataUrl) => {
    setUser(prev => ({
      ...prev,
      avatar: avatarDataUrl
    }));
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, updateAvatar, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
