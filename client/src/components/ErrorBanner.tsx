import type { ApiError } from '../api/http';
import { translateMessages } from '../api/messages';

const TITLES: Record<number, string> = {
  0: 'No hay conexión con la API',
  400: 'Datos no válidos (400)',
  401: 'Sesión no válida (401)',
  403: 'No tienes permiso para esta acción (403)',
  404: 'No se encontró el recurso (404)',
  409: 'Conflicto con datos existentes (409)',
  429: 'Demasiadas solicitudes (429)',
};

interface Props {
  error: ApiError | null;
  /** Títulos propios para algunos códigos (por ejemplo, un 401 en el login). */
  titles?: Partial<Record<number, string>>;
}

/** Muestra un error de la API con un título comprensible según su código HTTP. */
export function ErrorBanner({ error, titles }: Props) {
  if (!error) return null;
  const title = titles?.[error.status] ?? TITLES[error.status] ?? `Error del servidor (${error.status})`;
  return (
    <div className="banner banner-error" role="alert">
      <strong>{title}</strong>
      <ul>
        {translateMessages(error.messages).map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  );
}
