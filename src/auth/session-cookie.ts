import type { NextFunction, Request, Response } from 'express';

export const SESSION_COOKIE = 'access_token';

export function readSessionCookie(req: Request): string | null {
  const match = req.headers?.cookie?.match(/(?:^|;\s*)access_token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export const cookieOptions = (req: Request) => ({
  httpOnly: true, // JavaScript no puede leerla
  sameSite: 'lax' as const, // no viaja en peticiones POST desde otros sitios
  secure: req.secure || req.headers['x-forwarded-proto'] === 'https',
  path: '/',
});

/**
 * Anti CSRF: si una escritura se autentica con la cookie, exige un encabezado
 * propio. Otra web no puede enviarlo sin pasar por CORS.
 */
export function csrfGuard(req: Request, res: Response, next: NextFunction): void {
  const unsafe = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  if (
    unsafe &&
    !req.headers.authorization &&
    readSessionCookie(req) &&
    req.headers['x-requested-with'] !== 'becas-web'
  ) {
    res.status(403).json({ statusCode: 403, error: 'Forbidden', message: 'Solicitud no permitida (CSRF)' });
    return;
  }
  next();
}
