import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { api, setSessionActive, setUnauthorizedHandler } from '../api/http';
import type { LoginResponse, Role, SessionUser } from '../api/types';

const STORAGE_KEY = 'becas.session';

interface Session {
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
  // La sesión se registra en el cliente HTTP de forma síncrona: los efectos de
  // las pantallas hijas se ejecutan antes que los del proveedor.
  const [session, setSession] = useState<Session | null>(() => {
    const stored = readSession();
    setSessionActive(stored !== null);
    return stored;
  });
  const [notice, setNotice] = useState<string | null>(null);

  const logout = useCallback(() => {
    setSessionActive(false);
    void api.post('/auth/logout', {}).catch(() => {});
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

  // Al abrir la página, comprueba que la cookie siga siendo válida (401 = cerrar).
  useEffect(() => {
    if (readSession()) void api.get('/auth/me').catch(() => {});
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await api.post<LoginResponse>('/auth/login', { email, password });
    const next: Session = { user: data.user };
    setSessionActive(true);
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
