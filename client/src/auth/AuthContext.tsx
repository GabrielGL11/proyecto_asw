import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { api, setAuthToken, setUnauthorizedHandler } from '../api/http';
import type { LoginResponse, Role, SessionUser } from '../api/types';

const STORAGE_KEY = 'becas.session';

interface Session {
  token: string;
  user: SessionUser;
}

interface AuthContextValue {
  user: SessionUser | null;
  role: Role | null;
  isAuthenticated: boolean;
  /** Aviso (por ejemplo "tu sesión expiró") que se muestra en la pantalla de login. */
  notice: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // El token se registra en el cliente HTTP de forma síncrona: los efectos de
  // las pantallas hijas se ejecutan antes que los del proveedor.
  const [session, setSession] = useState<Session | null>(() => {
    const stored = readSession();
    setAuthToken(stored?.token ?? null);
    return stored;
  });
  const [notice, setNotice] = useState<string | null>(null);

  const logout = useCallback(() => {
    setAuthToken(null);
    localStorage.removeItem(STORAGE_KEY);
    setSession(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout();
      setNotice('Tu sesión expiró o no es válida. Inicia sesión de nuevo.');
    });
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const login = useCallback(async (email: string, password: string) => {
    const data = await api.post<LoginResponse>('/auth/login', { email, password });
    const next: Session = { token: data.accessToken, user: data.user };
    setAuthToken(next.token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setNotice(null);
    setSession(next);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      role: session?.user.role ?? null,
      isAuthenticated: session !== null,
      notice,
      login,
      logout,
    }),
    [session, notice, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return context;
}
