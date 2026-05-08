import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, getUser, saveUser, logout as doLogout } from '../lib/auth';

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({ user: null, setUser: () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);

  useEffect(() => { setUserState(getUser()); }, []);

  function setUser(u: User | null) {
    if (u) { saveUser(u); setUserState(u); }
    else { doLogout(); setUserState(null); }
  }

  function logout() { doLogout(); setUserState(null); }

  return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
