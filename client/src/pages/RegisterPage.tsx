import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, ApiError, toApiError } from '../api/http';
import { useAuth } from '../auth/AuthContext';
import { PasswordInput } from '../components/PasswordInput';
import { ErrorBanner } from '../components/ErrorBanner';

export function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<ApiError | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    try {
      await api.post('/auth/register', { email, password });
      await login(email, password);
      navigate('/solicitudes');
    } catch (err) {
      setError(toApiError(err));
    }
  }

  return (
    <form className="card narrow" onSubmit={submit}>
      <h1>Crear cuenta</h1>
      <ErrorBanner error={error} />
      <label>
        Correo
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <PasswordInput label="Contraseña" value={password} onChange={setPassword} />
      <button className="btn btn-primary">Registrarme</button>
      <p className="hint">
        Después, un administrador debe vincular tu cuenta a tu ficha de estudiante.{' '}
        <Link to="/login">Ya tengo cuenta</Link>
      </p>
    </form>
  );
}
