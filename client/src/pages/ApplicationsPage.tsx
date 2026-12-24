import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, toApiError } from '../api/http';
import type { ApiError } from '../api/http';
import { APPLICATION_STATUSES } from '../api/types';
import type {
  Application,
  ApplicationStatus,
  CreateApplicationInput,
  Paginated,
  Scholarship,
  Student,
} from '../api/types';
import { useAuth } from '../auth/AuthContext';
import { ErrorBanner } from '../components/ErrorBanner';
import { roleLabel } from '../format';
import { useApi } from '../hooks/useApi';

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  pendiente: 'Pendiente',
  revision: 'En revisión',
  aprobada: 'Aprobada',
  rechazada: 'Rechazada',
  correccion: 'En corrección',
};

function StatusBadge({ status }: { status: ApplicationStatus }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status] ?? status}</span>;
}

export function ApplicationsPage() {
  const { role } = useAuth();
  const [searchParams] = useSearchParams();
  const { data, error, loading, reload } = useApi<Paginated<Application>>(
    '/applications?page=1&limit=20',
  );
  // Los listados de estudiantes y becas llenan los desplegables del formulario.
  // Un estudiante solo puede solicitar a su nombre; el personal elige de la lista.
  const own = useApi<Student>(role === 'student' ? '/students/me' : null);
  const list = useApi<Paginated<Student>>(role === 'student' ? null : '/students?page=1&limit=50');
  const students = role === 'student' ? { data: own.data ? { items: [own.data] } : null } : list;
  const scholarships = useApi<Paginated<Scholarship>>('/scholarships?page=1&limit=50');

  const [studentId, setStudentId] = useState('');
  const [scholarshipId, setScholarshipId] = useState(searchParams.get('beca') ?? '');
  const [gpa, setGpa] = useState('');
  const [income, setIncome] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState<ApiError | null>(null);
  const [actionError, setActionError] = useState<ApiError | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Cambios de estado elegidos pero todavía NO confirmados: { idSolicitud: estadoNuevo }.
  const [drafts, setDrafts] = useState<Record<number, ApplicationStatus>>({});
  const [savingId, setSavingId] = useState<number | null>(null);

  const resetForm = () => {
    setStudentId('');
    setScholarshipId('');
    setGpa('');
    setIncome('');
    setComment('');
    setFormError(null);
  };

  // Operación de escritura 1: crear solicitud (cualquier usuario autenticado).
  const handleCreate = async (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setSuccess(null);
    const body: CreateApplicationInput = {
      studentId: Number(studentId),
      scholarshipId: Number(scholarshipId),
      gpa: Number(gpa),
      income: Number(income),
      ...(comment.trim() ? { comment: comment.trim() } : {}),
    };
    try {
      const created = await api.post<Application>('/applications', body);
      setSuccess(`Solicitud #${created.id} creada con estado "${STATUS_LABELS[created.status]}".`);
      setGpa('');
      setIncome('');
      setComment('');
      reload();
    } catch (err) {
      setFormError(toApiError(err));
    }
  };

  // Operación de escritura 2: cambiar estado, en dos pasos.
  // 1) Elegir el estado nuevo en el desplegable (solo queda como borrador).
  const handleDraft = (application: Application, status: ApplicationStatus) => {
    setActionError(null);
    setSuccess(null);
    setDrafts((current) => {
      const next = { ...current };
      if (status === application.status) delete next[application.id];
      else next[application.id] = status;
      return next;
    });
  };

  const cancelDraft = (id: number) => {
    setDrafts((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  };

  // 2) Confirmar: recién aquí se llama a la API (solo revisor o administrador;
  //    si un estudiante lo intenta, la API responde 403 y se muestra el error).
  const confirmStatus = async (application: Application) => {
    const status = drafts[application.id];
    if (!status) return;
    setSavingId(application.id);
    setActionError(null);
    setSuccess(null);
    try {
      await api.patch<Application>(`/applications/${application.id}/status`, { status });
      setSuccess(
        `Solicitud #${application.id}: estado cambiado de "${STATUS_LABELS[application.status]}" a "${STATUS_LABELS[status]}".`,
      );
    } catch (err) {
      setActionError(toApiError(err));
    } finally {
      cancelDraft(application.id); // el desplegable vuelve al estado real
      setSavingId(null);
      reload();
    }
  };

  return (
    <section>
      <h1>Solicitudes</h1>
      {success && <div className="banner banner-ok">{success}</div>}

      <div className="card">
        <h2>Nueva solicitud</h2>
        <ErrorBanner error={formError} />
        <ErrorBanner error={own.error} />
        <form onSubmit={handleCreate} className="grid">
          <label>
            Estudiante
            {students.data ? (
              <select value={studentId} onChange={(e) => setStudentId(e.target.value)} required>
                <option value="">Selecciona un estudiante…</option>
                {students.data.items.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.firstName} {student.lastName} (ID {student.id})
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="number"
                placeholder="ID del estudiante"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                required
              />
            )}
          </label>
          <label>
            Beca
            {scholarships.data ? (
              <select
                value={scholarshipId}
                onChange={(e) => setScholarshipId(e.target.value)}
                required
              >
                <option value="">Selecciona una beca…</option>
                {scholarships.data.items.map((scholarship) => (
                  <option key={scholarship.id} value={scholarship.id}>
                    {scholarship.name}
                    {scholarship.isActive ? '' : ' (inactiva)'}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="number"
                placeholder="ID de la beca"
                value={scholarshipId}
                onChange={(e) => setScholarshipId(e.target.value)}
                required
              />
            )}
          </label>
          <label>
            Promedio (GPA)
            <input
              type="number"
              step="any"
              inputMode="decimal"
              value={gpa}
              onChange={(e) => setGpa(e.target.value)}
              required
            />
          </label>
          <label>
            Ingreso familiar
            <input
              type="number"
              step="any"
              inputMode="decimal"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              required
            />
          </label>
          <label className="wide">
            Comentario (opcional)
            <input value={comment} onChange={(e) => setComment(e.target.value)} />
          </label>
          <div className="wide form-actions">
            <button type="submit" className="btn btn-primary">
              Crear solicitud
            </button>
            <button type="button" className="btn btn-secondary" onClick={resetForm}>
              Limpiar
            </button>
          </div>
        </form>
      </div>

      <h2>Listado</h2>
      <p className="hint">
        Tu rol: <strong>{roleLabel(role)}</strong>. Para cambiar un estado, elige el nuevo valor y pulsa
        «Confirmar cambio». Solo el revisor o el administrador pueden hacerlo.
      </p>
      <ErrorBanner error={error} />
      <ErrorBanner error={actionError} />
      {loading && !data && <p>Cargando…</p>}
      {data && data.items.length === 0 && <p>No hay solicitudes registradas.</p>}
      {data && data.items.length > 0 && (
        <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Estudiante</th>
              <th>Beca</th>
              <th>GPA</th>
              <th>Estado actual</th>
              <th>Cambiar estado</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((application) => {
              const draft = drafts[application.id];
              const saving = savingId === application.id;
              return (
                <tr key={application.id}>
                  <td>
                    <Link to={`/solicitudes/${application.id}`}>Ver #{application.id}</Link>
                  </td>
                  <td>
                    {application.student
                      ? `${application.student.firstName} ${application.student.lastName}`
                      : '—'}
                  </td>
                  <td>{application.scholarship?.name ?? '—'}</td>
                  <td>{Number(application.gpa).toFixed(2)}</td>
                  <td>
                    <StatusBadge status={application.status} />
                  </td>
                  <td>
                    <div className="row-actions">
                      <select
                        aria-label={`Nuevo estado de la solicitud ${application.id}`}
                        value={draft ?? application.status}
                        disabled={saving}
                        onChange={(e) => handleDraft(application, e.target.value as ApplicationStatus)}
                      >
                        {APPLICATION_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                      {draft && (
                        <>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            disabled={saving}
                            onClick={() => confirmStatus(application)}
                          >
                            {saving ? 'Guardando…' : 'Confirmar cambio'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            disabled={saving}
                            onClick={() => cancelDraft(application.id)}
                          >
                            Cancelar
                          </button>
                        </>
                      )}
                    </div>
                    {draft && (
                      <p className="draft-note">
                        ¿Cambiar de «{STATUS_LABELS[application.status]}» a «{STATUS_LABELS[draft]}»?
                      </p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      )}
    </section>
  );
}
