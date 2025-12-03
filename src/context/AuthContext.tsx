import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { User } from '@types/index';
import { getUsers, saveUsers, getCurrentUser, saveCurrentUser } from '@utils/storage';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  register: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Simple auth provider that stores users + current user
 * locally using AsyncStorage.
 *
 * NOTE: This is only for demo / assignment purposes and
 * is NOT secure enough for production apps.
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // On app start: load current user from storage
  useEffect(() => {
    const bootstrap = async () => {
      const existingUser = await getCurrentUser();
      setUser(existingUser);
      setLoading(false);
    };
    bootstrap();
  }, []);

  const register = async (email: string, password: string) => {
    const users = await getUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      Alert.alert('Registration failed', 'User with this email already exists.');
      return;
    }
    const nextUsers = [...users, { email, password }];
    await saveUsers(nextUsers);
    const newUser: User = { email };
    await saveCurrentUser(newUser);
    setUser(newUser);
  };

  const login = async (email: string, password: string) => {
    const users = await getUsers();
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );
    if (!found) {
      Alert.alert('Login failed', 'Invalid email or password.');
      return;
    }
    const loggedInUser: User = { email: found.email };
    await saveCurrentUser(loggedInUser);
    setUser(loggedInUser);
  };

  const logout = async () => {
    await saveCurrentUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
};
