import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from './helpers/app.js';
import { prepareTestDatabase } from './helpers/database.js';

/**
 * PARTE 3 — Documentación Swagger (CP-35).
 * Se ejecuta bien solo cuando las Partes 1, 2 y 3 ya están integradas.
 */
describe('Documentación Swagger / OpenAPI (E2E)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    await prepareTestDatabase();
    app = await createTestApp({ swagger: true });
  });

  afterAll(async () => {
    await app.close();
  });

  it('CP-35 /api/docs-json publica título, versión, Bearer y los endpoints principales', async () => {
    const res = await request(app.getHttpServer()).get('/api/docs-json').expect(200);
    const doc = res.body;

    expect(doc.info.title).toBe('API Sistema de Gestión de Becas ULEAM');
    expect(doc.info.version).toBe('1.0.0');
    expect(doc.components.securitySchemes).toHaveProperty('bearer');
    expect(doc.components.securitySchemes.bearer.scheme).toBe('bearer');

    for (const path of [
      '/auth/login',
      '/auth/register',
      '/students',
      '/scholarships',
      '/applications/{id}/status',
      '/documents',
      '/tracking',
      '/users/{id}/role',
    ]) {
      expect(doc.paths).toHaveProperty([path]);
    }
    // Rutas con candado declaran seguridad Bearer.
    expect(doc.paths['/scholarships'].post.security).toContainEqual({ bearer: [] });
    // Parámetros de consulta documentados.
    const names = doc.paths['/students'].get.parameters.map((p: { name: string }) => p.name);
    expect(names).toEqual(expect.arrayContaining(['page', 'limit', 'sortBy', 'order']));
    // La interfaz Swagger UI también responde.
    await request(app.getHttpServer()).get('/api/docs').expect(200);
  });
});
