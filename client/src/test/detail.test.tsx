import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { ApplicationDetailPage } from '../pages/ApplicationDetailPage';

const auth = { user: { role: 'student' } };
vi.mock('../auth/AuthContext', () => ({ useAuth: () => auth }));
vi.mock('../hooks/useApi', () => ({
  useApi: (path: string) => ({
    reload: vi.fn(),
    error: null,
    data: path.startsWith('/applications')
      ? { status: 'pendiente', gpa: 9, student: { firstName: 'Ana', lastName: 'Paz' }, scholarship: { name: 'Beca' } }
      : path.startsWith('/documents')
        ? [{ id: 1, name: 'Malo', url: 'javascript:alert(1)', status: 'pendiente' }]
        : [],
  }),
}));

const show = () =>
  render(
    <MemoryRouter initialEntries={['/solicitudes/1']}>
      <Routes>
        <Route path="/solicitudes/:id" element={<ApplicationDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );

afterEach(cleanup);

it('el estudiante no ve los controles del personal ni enlaces peligrosos', () => {
  auth.user.role = 'student';
  show();
  expect(screen.queryByRole('button', { name: 'Guardar estado y nota' })).toBeNull();
  expect(screen.queryByRole('link', { name: 'Malo' })).toBeNull();
});

it('el revisor puede agregar notas', () => {
  auth.user.role = 'reviewer';
  show();
  expect(screen.getByRole('button', { name: 'Guardar estado y nota' })).toBeTruthy();
});
