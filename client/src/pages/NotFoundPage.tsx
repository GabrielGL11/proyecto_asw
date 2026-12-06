import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="card narrow">
      <h1>Página no encontrada</h1>
      <p>La dirección que abriste no existe en este cliente.</p>
      <Link to="/becas" className="btn btn-primary">
        Ir a las becas
      </Link>
    </section>
  );
}
