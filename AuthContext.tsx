import React, { createContext, ReactNode, useContext, useMemo, useState } from 'react';

type AuthContextValue = {
  userEmail: string | null; // null means signed out
  signUp: (email: string, password: string) => string | null; // returns an error message or null
  logIn: (email: string, password: string) => string | null;
  logOut: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Demo-only storage: accounts live in memory and reset when the app restarts.
// Swap this for a real backend (e.g. Firebase Auth or Supabase) before shipping.
const accounts = new Map<string, string>(); // email -> password

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      userEmail,
      signUp: (email, password) => {
        const key = email.trim().toLowerCase();
        if (accounts.has(key)) return 'An account with this email already exists.';
        accounts.set(key, password);
        setUserEmail(key);
        return null;
      },
      logIn: (email, password) => {
        const key = email.trim().toLowerCase();
        if (accounts.get(key) !== password) return 'Email or password is incorrect.';
        setUserEmail(key);
        return null;
      },
      logOut: () => setUserEmail(null),
    }),
    [userEmail]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
