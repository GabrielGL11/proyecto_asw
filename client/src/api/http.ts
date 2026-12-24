/**
 * Cliente HTTP centralizado (Fetch API). Todas las pantallas llaman a la API
 * únicamente a través de `request`: aquí se agrega el token Bearer, se
 * interpreta la forma uniforme de error de la API
 * ({ statusCode, error, message, path, timestamp }) y se reacciona a un 401.
 */
const BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:5500').replace(/\/$/, '');

// El token vive en una cookie HttpOnly: aquí solo se sabe si hay sesión.
let sessionActive = false;
let onUnauthorized: (() => void) | null = null;

export function setSessionActive(value: boolean): void {
  sessionActive = value;
}

/** El contexto de sesión registra aquí qué hacer cuando la API responde 401. */
export function setUnauthorizedHandler(handler: (() => void) | null): void {
  onUnauthorized = handler;
}

export class ApiError extends Error {
  status: number;
  messages: string[];

  constructor(status: number, messages: string[]) {
    super(messages[0] ?? 'Error');
    this.name = 'ApiError';
    this.status = status;
    this.messages = messages;
  }
}

export function toApiError(error: unknown): ApiError {
  return error instanceof ApiError
    ? error
    : new ApiError(0, ['Ocurrió un error inesperado.']);
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'X-Requested-With': 'becas-web',
  };
  // Con FormData (archivos) el navegador pone el Content-Type.
  const isForm = options.body instanceof FormData;
  if (options.body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
  const hadSession = sessionActive;

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      credentials: 'include',
      body: isForm
        ? (options.body as FormData)
        : options.body !== undefined
          ? JSON.stringify(options.body)
          : undefined,
    });
  } catch {
    throw new ApiError(0, [
      'No se pudo conectar con la API. Verifica que esté encendida y que CORS_ORIGINS incluya el origen de este cliente.',
    ]);
  }

  const text = await response.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const body = (data ?? {}) as { message?: string | string[] };
    const messages = Array.isArray(body.message)
      ? body.message
      : body.message
        ? [body.message]
        : [response.statusText || 'Error'];
    // Un 401 con token enviado significa sesión vencida o inválida.
    if (response.status === 401 && hadSession) onUnauthorized?.();
    throw new ApiError(response.status, messages);
  }
  return data as T;
}

/** Descarga un archivo protegido: un enlace normal no enviaría el token. */
export async function download(path: string, filename: string): Promise<void> {
  const response = await fetch(`${BASE_URL}${path}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new ApiError(response.status, ['No se pudo descargar el archivo.']);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(await response.blob());
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body }),
  patch: <T>(path: string, body: unknown) => request<T>(path, { method: 'PATCH', body }),
};
