import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import * as authApi from '../services/authService';
import { AuthContext } from './authContextValue';



export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on mount and load profile inline to avoid
    // declaring a separate function that would need to be included in deps.
    const savedToken = Cookies.get('token');
    if (savedToken) {
      setToken(savedToken);
      (async (authToken) => {
        try {
          const response = await authApi.getProfile(authToken);
          setUser(response.data);
        } catch (error) {
          console.error('Failed to load user profile:', error);
          // logout is declared below; when this effect runs the identifier
          // will be defined in the same render cycle, so it's safe to call.
          logout();
        } finally {
          setLoading(false);
        }
      })(savedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const response = await authApi.login({ email, password });
    const { token: newToken, user: userData } = response.data;
    
    setToken(newToken);
    setUser(userData);
    Cookies.set('token', newToken, { expires: 7, secure: true, sameSite: 'strict' });
    
    return response;
  };

  const register = async (name, email, password) => {
    const response = await authApi.register({ name, email, password });
    const { token: newToken, user: userData } = response.data;
    
    setToken(newToken);
    setUser(userData);
    Cookies.set('token', newToken, { expires: 7, secure: true, sameSite: 'strict' });
    
    return response;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    Cookies.remove('token');
  };

  const updateProfile = async (data) => {
    const response = await authApi.updateProfile(data, token);
    setUser(response.data.user);
    return response;
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
