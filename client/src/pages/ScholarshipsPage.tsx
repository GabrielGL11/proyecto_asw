import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Paginated, Scholarship } from '../api/types';
import { ErrorBanner } from '../components/ErrorBanner';
import { formatDate } from '../format';
import { useApi } from '../hooks/useApi';

const PAGE_SIZE = 10;

export function ScholarshipsPage() {
  const [page, setPage] = useState(1);
  const { data, error, loading } = useApi<Paginated<Scholarship>>(
    `/scholarships?page=${page}&limit=${PAGE_SIZE}`,
  );

  return (
    <section>
      <h1>Becas</h1>
      <ErrorBanner error={error} />
      {loading && !data && <p>Cargando…</p>}
      {data && data.items.length === 0 && <p>No hay becas registradas.</p>}
      {data && data.items.length > 0 && (
        <div className="cards">
          {data.items.map((scholarship) => (
            <article className="card beca" key={scholarship.id}>
              <span className={`badge ${scholarship.isActive ? 'badge-aprobada' : 'badge-pendiente'}`}>
                {scholarship.isActive ? 'Activa' : 'Inactiva'}
              </span>
              <h2>{scholarship.name}</h2>
              <p className="monto">$ {Number(scholarship.amount).toFixed(2)}</p>
              <p className="hint">
                {formatDate(scholarship.startDate)} – {formatDate(scholarship.endDate)}
              </p>
              <Link className="btn btn-secondary btn-sm" to={`/becas/${scholarship.id}`}>
                Ver detalle
              </Link>
            </article>
          ))}
        </div>
      )}
      {data && (
        <div className="pager">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Anterior
          </button>
          <span>
            Página {data.meta.page} de {Math.max(data.meta.totalPages, 1)}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={page >= data.meta.totalPages}
            onClick={() => setPage(page + 1)}
          >
            Siguiente
          </button>
        </div>
      )}
    </section>
  );
}
