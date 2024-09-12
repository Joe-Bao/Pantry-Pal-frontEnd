import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { useRouter, useSegments } from 'expo-router';

type User = {
  username: string;
  // Add other user properties as needed
};

type AuthContextType = {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    checkLoginState();
  }, []);

  useEffect(() => {
    const inAuthGroup = segments[0] === '(auth)';
    
    if (!isLoggedIn && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (isLoggedIn && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [isLoggedIn, segments]);

  const checkLoginState = async () => {
    const token = await SecureStore.getItemAsync('userToken');
    if (token) {
      // Here, you should validate the token with your backend
      // For now, we'll assume it's valid if it exists
      setIsLoggedIn(true);
      setUser({ username: 'DemoUser' }); // Replace with actual user data
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      // Here, make an API call to validate credentials
      // For demo purposes, we'll just set a dummy token
      await SecureStore.setItemAsync('userToken', 'dummy-auth-token');
      setIsLoggedIn(true);
      setUser({ username: 'DemoUser' }); // Replace with actual user data
    } catch (error) {
      console.error('Login failed:', error);
      throw error; // Rethrow the error so it can be caught in the login component
    }
  };

  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync('userToken');
      setIsLoggedIn(false);
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
      // Handle logout error
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};