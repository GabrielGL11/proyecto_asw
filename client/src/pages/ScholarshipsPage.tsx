import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Paginated, Scholarship } from '../api/types';
import { ErrorBanner } from '../components/ErrorBanner';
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
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Monto</th>
              <th>Vigencia</th>
              <th>Activa</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {data.items.map((scholarship) => (
              <tr key={scholarship.id}>
                <td>{scholarship.name}</td>
                <td>$ {Number(scholarship.amount).toFixed(2)}</td>
                <td>
                  {scholarship.startDate} → {scholarship.endDate}
                </td>
                <td>{scholarship.isActive ? 'Sí' : 'No'}</td>
                <td>
                  <Link className="btn btn-secondary btn-sm" to={`/becas/${scholarship.id}`}>
                    Ver detalle
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
