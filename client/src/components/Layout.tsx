import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { roleLabel } from '../format';

export function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <header className="topbar">
        <Link to="/becas" className="brand">
          Becas ULEAM
        </Link>
        <nav>
          <NavLink to="/becas">Becas</NavLink>
          <NavLink to="/solicitudes">Solicitudes</NavLink>
          {user?.role === 'admin' && <NavLink to="/cuentas">Cuentas</NavLink>}
        </nav>
        <div className="session">
          {isAuthenticated && user ? (
            <>
              <span>
                {user.email} · <em>{roleLabel(user.role)}</em>
              </span>
              <button type="button" className="btn btn-light btn-sm" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-light btn-sm">
              Iniciar sesión
            </Link>
          )}
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
