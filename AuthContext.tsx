import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from './types';
import { MOCK_USERS } from './mockData';

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USERS[0]); // Default to Learner for demo

  const login = (role: UserRole) => {
    const foundUser = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    setUser(foundUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
