import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { LoginPage } from '../pages/LoginPage';

const auth = { isAuthenticated: false, login: vi.fn(), notice: null as string | null };
vi.mock('../auth/AuthContext', () => ({ useAuth: () => auth }));

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/solicitudes" element={<p>Contenido privado</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  auth.isAuthenticated = false;
});

describe('sesión', () => {
  it('sin sesión, una ruta protegida lleva al login', () => {
    renderAt('/solicitudes');
    expect(screen.queryByText('Contenido privado')).toBeNull();
    expect(screen.getByRole('button', { name: 'Ingresar' })).toBeTruthy();
  });

  it('con sesión, muestra el contenido', () => {
    auth.isAuthenticated = true;
    renderAt('/solicitudes');
    expect(screen.getByText('Contenido privado')).toBeTruthy();
  });

  it('envía el correo y la contraseña', () => {
    auth.login.mockResolvedValue(undefined);
    const { container } = renderAt('/login');
    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'a@b.com' } });
    fireEvent.change(container.querySelector('input[type="password"]')!, {
      target: { value: 'Clave123!' },
    });
    fireEvent.submit(container.querySelector('form')!);
    expect(auth.login).toHaveBeenCalledWith('a@b.com', 'Clave123!');
  });
});
