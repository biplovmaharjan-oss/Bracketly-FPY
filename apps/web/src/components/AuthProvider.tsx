'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type User = { id: string; email: string; displayName: string; role: 'PLAYER' | 'ORGANIZER' | 'ADMIN' };

type Auth = {
  user: User | null | undefined; // undefined = still checking, null = not logged in
  setUser: (user: User | null) => void;
};

const AuthContext = createContext<Auth>({ user: undefined, setUser: () => {} });

// Any component can call useAuth() to know who is logged in.
export const useAuth = () => useContext(AuthContext);

// Wraps the whole site. When the site opens, it asks the API who is logged in.
export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>();

  useEffect(() => {
    // credentials: 'include' sends the login cookie with the request.
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      // If the user logged in while we were waiting, keep that newer answer.
      .then((found) => setUser((current) => (current === undefined ? found : current)));
  }, []);

  return <AuthContext value={{ user, setUser }}>{children}</AuthContext>;
}
