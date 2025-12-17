import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('AuthContext: Checking initial auth state');
    const currentUser = authService.getCurrentUser();
    console.log('AuthContext: Current user from storage:', currentUser);
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    console.log('AuthContext: Login called');
    const data = await authService.login(credentials);
    console.log('AuthContext: Login response:', data);
    setUser(data.user);
    return data;
  };

  const register = async (userData) => {
    console.log('AuthContext: Register called');
    const data = await authService.register(userData);
    console.log('AuthContext: Register response:', data);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    console.log('AuthContext: Logout called');
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isSeller: user?.role === 'seller',
    isCustomer: user?.role === 'customer',
    loading
  };

  console.log('AuthContext: Current state:', {
    user,
    isAuthenticated: !!user,
    loading
  });

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};