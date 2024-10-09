import React, { createContext, useState, useContext, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import { useRouter, useSegments } from "expo-router";
import { loginUser, getAllUserLists } from "@/utils/api";
import { KeyToId } from "@/utils/client/format";
import { User, ShoppingList } from "@/utils/api/types.gen";

type AuthContextType = {
  isLoggedIn: boolean;
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchUserLists: () => Promise<ShoppingList[]>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    checkLoginState();
  }, []);

  useEffect(() => {
    const inAuthGroup = segments[0] === "(auth)";

    if (!isLoggedIn && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isLoggedIn && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [isLoggedIn, segments]);

  const checkLoginState = async () => {
    const token = await SecureStore.getItemAsync("userToken");
    if (token) {
      setIsLoggedIn(true);
      // TODO: Fetch actual user data using the token
      setUser({ username: "DemoUser" } as User);
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  const login = async (username: string, password: string) => {
    try {
      // Here, make an API call to validate credentials
      const response = await loginUser({
        body: { username, password },
        baseUrl: "http://localhost:8000/",
      });
      const user = await response.data;
      console.log(response.error);

      // if user undefined throw error
      if (!user) throw new Error("No user available");
      console.log(user);

      // For demo purposes, we'll just set a dummy token
      await SecureStore.setItemAsync("userToken", KeyToId(user.PK));
      // ^ can be used throughout the app
      setIsLoggedIn(true);
      setUser(user); // Replace with actual user data
    } catch (error) {
      console.error("Login failed:", error);
      throw error; // Rethrow the error so it can be caught in the login component
    }
  };

  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync("userToken");
      setIsLoggedIn(false);
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const fetchUserLists = async (): Promise<ShoppingList[]> => {
    try {
      // The token is the userId (PK) that we stored during login
      const token = await SecureStore.getItemAsync("userToken");
      if (!token) throw new Error("No user token found");
  
      const userId = token;
      const response = await getAllUserLists({
        path: { userId },
        baseUrl: "http://localhost:8000/",
      });
  
      if (!response.data) {
        throw new Error("No data received from the server");
      }
  
      return response.data;
    } catch (error) {
      console.error("Failed to fetch user lists:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout, fetchUserLists }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};