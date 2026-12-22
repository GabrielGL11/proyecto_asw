import { Link, useParams } from 'react-router-dom';
import type { Scholarship } from '../api/types';
import { ErrorBanner } from '../components/ErrorBanner';
import { formatDate } from '../format';
import { useApi } from '../hooks/useApi';

export function ScholarshipDetailPage() {
  const { id } = useParams();
  const { data, error, loading } = useApi<Scholarship>(`/scholarships/${id}`);

  return (
    <section>
      <p>
        <Link to="/becas" className="btn btn-secondary btn-sm">
          ← Volver a las becas
        </Link>
      </p>
      <ErrorBanner error={error} />
      {loading && !data && <p>Cargando…</p>}
      {data && (
        <article className="card">
          <h1>{data.name}</h1>
          <p>{data.description}</p>
          <dl>
            <dt>Monto</dt>
            <dd>$ {Number(data.amount).toFixed(2)}</dd>
            <dt>Vigencia</dt>
            <dd>
              {formatDate(data.startDate)} – {formatDate(data.endDate)}
            </dd>
            <dt>Estado</dt>
            <dd>{data.isActive ? 'Activa' : 'Inactiva'}</dd>
          </dl>
          <Link className="btn btn-primary" to={`/solicitudes?beca=${data.id}`}>
            Solicitar esta beca
          </Link>
        </article>
      )}
    </section>
  );
}
