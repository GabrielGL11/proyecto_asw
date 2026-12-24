import { useState, type FormEvent } from 'react';
import { api, ApiError, toApiError } from '../api/http';
import type { Paginated, SessionUser } from '../api/types';
import { useAuth } from '../auth/AuthContext';
import { ErrorBanner } from '../components/ErrorBanner';
import { useApi } from '../hooks/useApi';

interface StudentRow { id: number; firstName: string; lastName: string; userId: number | null }

export function AccountsPage() {
  const { user } = useAuth();
  const admin = user?.role === 'admin';
  const users = useApi<SessionUser[]>(admin ? '/users' : null);
  const students = useApi<Paginated<StudentRow>>(admin ? '/students?page=1&limit=50' : null);
  const [userId, setUserId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [error, setError] = useState<ApiError | null>(null);
  const [message, setMessage] = useState('');

  async function link(id: number | string, value: number | null) {
    setError(null);
    setMessage('');
    try {
      await api.patch(`/students/${id}/user`, { userId: value });
      setMessage(value === null ? 'Vínculo quitado.' : 'Cuenta vinculada.');
      students.reload();
    } catch (err) {
      setError(toApiError(err));
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void link(studentId, Number(userId));
  }

  if (!admin) return <p>Solo el administrador puede ver esta página.</p>;
  const list = students.data?.items ?? [];

  return (
    <>
      <h1>Cuentas de estudiantes</h1>
      {message && <p role="status">{message}</p>}
      <ErrorBanner error={error ?? users.error ?? students.error} />
      <form className="card" onSubmit={submit}>
        <label>Cuenta
          <select required value={userId} onChange={(e) => setUserId(e.target.value)}>
            <option value="">Selecciona una cuenta…</option>
            {users.data?.filter((u) => u.role === 'student').map((u) => (
              <option key={u.id} value={u.id}>{u.email}</option>
            ))}
          </select>
        </label>
        <label>Estudiante
          <select required value={studentId} onChange={(e) => setStudentId(e.target.value)}>
            <option value="">Selecciona un estudiante…</option>
            {list.map((s) => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>)}
          </select>
        </label>
        <button className="btn btn-primary">Vincular</button>
      </form>
      <ul>
        {list.map((s) => (
          <li key={s.id}>
            {s.firstName} {s.lastName}: {users.data?.find((u) => u.id === s.userId)?.email ?? 'sin cuenta'}{' '}
            {s.userId !== null && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => void link(s.id, null)}>Quitar</button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
