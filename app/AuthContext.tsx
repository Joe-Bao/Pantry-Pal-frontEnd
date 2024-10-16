import React, { createContext, useState, useContext, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import { useRouter, useSegments } from "expo-router";
import {
  loginUser,
  getUser,
  getAllUserLists,
  registerUser,
  patchUser,
} from "@/utils/api";
import { KeyToId } from "@/utils/client/format";
import {
  User,
  ShoppingList,
  UserRegister,
  PatchedUserInfoPatch,
} from "@/utils/api/types.gen";

type AuthContextType = {
  isLoggedIn: boolean;
  user: User | null;
  isRegistering: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchUserLists: () => Promise<ShoppingList[]>;
  register: (registerData: UserRegister) => Promise<void>;
  completeRegistration: () => void;
  updateUser: (updatedUserData: PatchedUserInfoPatch) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const segments = useSegments();

  // Runs once when the app starts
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

  // Runs on start, checks if the user is logged in
  const checkLoginState = async () => {
    const token = await SecureStore.getItemAsync("userToken");
    if (token) {
      try {
        const response = await getUser({
          path: { userId: token },
          baseUrl: "https://capable-vulture-pure.ngrok-free.app",
        });
        const user = await response.data;
        if (user) {
          setIsLoggedIn(true);
          setUser(user);
        } else {
          throw new Error("No user data received");
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        await SecureStore.deleteItemAsync("userToken");
        setIsLoggedIn(false);
        setUser(null);
      }
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  // Login function - working
  const login = async (username: string, password: string) => {
    try {
      // Here, make an API call to validate credentials
      const response = await loginUser({
        body: { username, password },
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
      });
      const user = response.data;

      // if user undefined throw error
      if (!user) throw new Error("No user available");

      await SecureStore.setItemAsync("userToken", KeyToId(user.PK));
      // ^ can be used throughout the app
      setIsLoggedIn(true);
      setUser(user);
    } catch (error) {
      console.error("Login failed:", error);
      throw error; // Rethrow the error so it can be caught in the login component
    }
  };

  // Logout
  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync("userToken");
      setIsLoggedIn(false);
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Register function - working
  const register = async (registerData: UserRegister) => {
    try {
      const response = await registerUser({
        body: registerData,
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
      });

      if (response.data) {
        // Automatically log the user in
        await SecureStore.setItemAsync("userToken", KeyToId(response.data.PK));
        setUser(response.data);
        setIsRegistering(true); // Set this flag to true
      } else {
        throw new Error("No data received from server");
      }
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  };

  // Complete registration function - working
  const completeRegistration = () => {
    setIsRegistering(false);
    setIsLoggedIn(true);
  };

  const updateUser = async (updatedUserData: PatchedUserInfoPatch) => {
    try {
      const token = await SecureStore.getItemAsync("userToken");
      if (!token) throw new Error("No user token found");

      const userId = token;
      const response = await patchUser({
        path: { userId },
        body: updatedUserData,
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
      });

      if (response.data) {
        setUser((prevUser) => {
          if (prevUser) {
            return { ...prevUser, ...response.data };
          }
          return prevUser;
        });
      } else {
        throw new Error("No data received from server");
      }
    } catch (error) {
      console.error("Failed to update user:", error);
      throw error;
    }
  };

  // Fetch user lists - working
  const fetchUserLists = async (): Promise<ShoppingList[]> => {
    try {
      // The token is the userId (PK) that we stored during login
      const token = await SecureStore.getItemAsync("userToken");
      if (!token) throw new Error("No user token found");

      const userId = token;
      const response = await getAllUserLists({
        path: { userId },
        baseUrl: "https://capable-vulture-pure.ngrok-free.app",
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
    <AuthContext.Provider
      value={{
        isLoggedIn,
        user,
        isRegistering,
        login,
        logout,
        fetchUserLists,
        register,
        completeRegistration,
        updateUser,
      }}
    >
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
