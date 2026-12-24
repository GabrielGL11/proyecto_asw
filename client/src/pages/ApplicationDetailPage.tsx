import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, ApiError, download, toApiError } from '../api/http';
import { useAuth } from '../auth/AuthContext';
import { ErrorBanner } from '../components/ErrorBanner';
import { useApi } from '../hooks/useApi';

interface Detail {
  status: string;
  gpa: string | number;
  student: { firstName: string; lastName: string };
  scholarship: { name: string };
}
interface Doc { id: number; name: string; url: string | null; fileType: string | null; status: string }
interface Note { id: number; status: string; comment: string | null }

const DOC_STATUSES = ['pendiente', 'cargado', 'observado', 'aprobado'];
const APP_STATUSES = ['pendiente', 'revision', 'aprobada', 'rechazada', 'correccion'];

export function ApplicationDetailPage() {
  const id = Number(useParams().id);
  const { user } = useAuth();
  const staff = user?.role === 'reviewer' || user?.role === 'admin';
  const detail = useApi<Detail>(`/applications/${id}`);
  const docs = useApi<Doc[]>(`/documents/application/${id}`);
  const notes = useApi<Note[]>(`/tracking/application/${id}`);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState('revision');
  const [comment, setComment] = useState('');
  const [error, setError] = useState<ApiError | null>(null);

  async function run(action: () => Promise<unknown>, done: () => void) {
    setError(null);
    try {
      await action();
      done();
    } catch (err) {
      setError(toApiError(err));
    }
  }

  function addDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!file === !url) {
      setError(new ApiError(400, ['Elige un archivo o pega un enlace (uno de los dos).']));
      return;
    }
    if (file && file.size > 2 * 1024 * 1024) {
      setError(new ApiError(400, ['El archivo no puede superar 2 MB.']));
      return;
    }
    const data = new FormData();
    data.append('applicationId', String(id));
    data.append('name', name);
    if (file) data.append('file', file);
    void run(
      () =>
        file
          ? api.post('/documents/upload', data)
          : api.post('/documents', { applicationId: id, name, url }),
      () => {
        form.reset();
        setName('');
        setUrl('');
        setFile(null);
        docs.reload();
      },
    );
  }

  function addNote(event: FormEvent) {
    event.preventDefault();
    void run(
      async () => {
        // Primero cambia el estado de la solicitud y luego deja constancia en el seguimiento.
        await api.patch(`/applications/${id}/status`, { status });
        await api.post('/tracking', { applicationId: id, status, comment: comment || undefined });
      },
      () => {
        setComment('');
        notes.reload();
        detail.reload();
      },
    );
  }

  if (detail.error) return <ErrorBanner error={detail.error} />;
  if (!detail.data) return <p>Cargando…</p>;

  return (
    <>
      <p><Link to="/solicitudes">← Volver a solicitudes</Link></p>
      <h1>Solicitud #{id}</h1>
      <div className="card">
        <p><strong>{detail.data.student.firstName} {detail.data.student.lastName}</strong> · {detail.data.scholarship.name}</p>
        <p>Promedio: {detail.data.gpa} · Estado: {detail.data.status}</p>
      </div>
      <ErrorBanner error={error ?? docs.error ?? notes.error} />

      <section className="card">
        <h2>Documentos</h2>
        {docs.data?.length === 0 && <p className="hint">Aún no hay documentos.</p>}
        <ul>
          {docs.data?.map((doc) => (
            <li key={doc.id}>
              {/* Solo enlaces web: evita direcciones como «javascript:». */}
              {doc.url && /^https?:\/\//i.test(doc.url) ? (
                <a href={doc.url} target="_blank" rel="noreferrer">{doc.name}</a>
              ) : (
                doc.name
              )}{' '}
              {doc.fileType && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    void run(
                      () => download(`/documents/${doc.id}/file`, `${doc.name}.${doc.fileType!.split('/')[1]}`),
                      () => {},
                    )
                  }
                >
                  Descargar
                </button>
              )}{' '}
              {staff ? (
                <select
                  aria-label={`Estado de ${doc.name}`}
                  value={doc.status}
                  onChange={(e) =>
                    void run(() => api.patch(`/documents/${doc.id}/status`, { status: e.target.value }), docs.reload)
                  }
                >
                  {DOC_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              ) : (
                <span className="hint">({doc.status})</span>
              )}
            </li>
          ))}
        </ul>
        <form onSubmit={addDocument}>
          <label>Nombre del documento<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Archivo (PDF, PNG o JPG, máx. 2 MB)<input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></label>
          <label>o pega un enlace<input type="url" value={url} onChange={(e) => setUrl(e.target.value)} /></label>
          <button className="btn btn-primary">Agregar documento</button>
        </form>
      </section>

      <section className="card">
        <h2>Seguimiento</h2>
        {notes.data?.length === 0 && <p className="hint">Aún no hay notas.</p>}
        <ul>
          {notes.data?.map((note) => (
            <li key={note.id}><strong>{note.status}</strong> {note.comment}</li>
          ))}
        </ul>
        {staff && (
          <form onSubmit={addNote}>
            <label>Nuevo estado de la solicitud
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {APP_STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Comentario<input value={comment} onChange={(e) => setComment(e.target.value)} /></label>
            <button className="btn btn-primary">Guardar estado y nota</button>
          </form>
        )}
      </section>
    </>
  );
}
