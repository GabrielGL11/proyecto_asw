import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from './helpers/app.js';
import { prepareTestDatabase } from './helpers/database.js';
import {
  type Accounts,
  bearer,
  createAccounts,
  expectErrorFormat,
  scholarshipBody,
  studentBody,
} from './helpers/accounts.js';

/**
 * PARTE 3 — Solicitudes e integridad referencial (CP-26 a CP-33).
 * El estudiante y la beca se crean en el beforeAll por la API.
 * Los casos son secuenciales: CP-27 crea la solicitud que usan CP-28 a CP-33.
 */
describe('API Becas ULEAM (E2E): solicitudes e integridad', () => {
  let app: INestApplication;
  let acc: Accounts;
  const run = Date.now();
  const api = () => request(app.getHttpServer());

  let studentId: number;
  let scholarshipId: number;
  let applicationId: number;

  const applicationBody = () => ({
    studentId,
    scholarshipId,
    gpa: 9.2,
    income: 650,
    comment: 'Solicitud de prueba E2E',
  });

  beforeAll(async () => {
    await prepareTestDatabase();
    app = await createTestApp();
    acc = await createAccounts(app);

    const student = await api()
      .post('/students')
      .set(bearer(acc.reviewer.token))
      .send(studentBody(`solicitante.${run}@live.uleam.edu.ec`))
      .expect(201);
    studentId = student.body.id;

    // La cuenta student1 queda vinculada a este estudiante (solo admin).
    await api()
      .patch(`/students/${studentId}/user`)
      .set(bearer(acc.admin.token))
      .send({ userId: acc.student1.id })
      .expect(200);

    const scholarship = await api()
      .post('/scholarships')
      .set(bearer(acc.admin.token))
      .send(scholarshipBody(`Beca solicitudes ${run}`))
      .expect(201);
    scholarshipId = scholarship.body.id;
  });

  afterAll(async () => {
    await app.close();
  });

  // ───────────────────────── Solicitudes ─────────────────────────
  describe('Solicitudes', () => {
    it('CP-26 estudiante inactivo, estudiante inexistente y beca inexistente → 400 y 404', async () => {
      const inactive = await api()
        .post('/students')
        .set(bearer(acc.reviewer.token))
        .send(studentBody(`inactivo.${run}@live.uleam.edu.ec`, { isActive: false }))
        .expect(201);
      await api()
        .post('/applications')
        .set(bearer(acc.reviewer.token))
        .send({ ...applicationBody(), studentId: inactive.body.id })
        .expect(400);
      await api()
        .post('/applications')
        .set(bearer(acc.student1.token))
        .send({ ...applicationBody(), studentId: 999999 })
        .expect(404);
      await api()
        .post('/applications')
        .set(bearer(acc.student1.token))
        .send({ ...applicationBody(), scholarshipId: 999999 })
        .expect(404);
    });

    it('la cookie HttpOnly autentica y exige el encabezado anti CSRF', async () => {
      const body = { email: 'cookie@example.com', password: 'Prueba123!' };
      await api().post('/auth/register').send(body).expect(201);
      const login = await api().post('/auth/login').send(body).expect(201);
      const cookie = String(login.headers['set-cookie']);
      expect(cookie).toContain('HttpOnly');
      await api().get('/auth/me').set('Cookie', cookie).expect(200);
      await api().post('/applications').set('Cookie', cookie).send({}).expect(403);
      await api()
        .post('/auth/logout')
        .set('Cookie', cookie)
        .set('X-Requested-With', 'becas-web')
        .expect(204);
    });

    it('las consultas exigen sesión y cada estudiante ve solo lo suyo', async () => {
      await api().get('/applications').expect(401);
      await api().get('/students').expect(401);
      const other = await api().get('/applications').set(bearer(acc.student2.token)).expect(200);
      expect(other.body.items).toHaveLength(0);
      await api().get(`/students/${studentId}`).set(bearer(acc.student2.token)).expect(404);
      await api().get(`/students/${studentId}`).set(bearer(acc.student1.token)).expect(200);
    });

    it('un estudiante no puede solicitar a nombre de otro → 403', async () => {
      await api()
        .post('/applications')
        .set(bearer(acc.student2.token))
        .send(applicationBody())
        .expect(403);
    });

    it('CP-27 crear solicitud (queda con propietario) y repetirla → 201 y 409', async () => {
      const res = await api()
        .post('/applications')
        .set(bearer(acc.student1.token))
        .send(applicationBody())
        .expect(201);
      applicationId = res.body.id;
      expect(res.body.status).toBe('pendiente');
      expect(res.body.createdByUserId).toBe(acc.student1.id);
      await api().post('/applications').set(bearer(acc.student1.token)).send(applicationBody()).expect(409);
    });

    it('CP-28 PATCH por ajeno, propietario, revisor y admin → 403, 200, 200 y 200', async () => {
      const url = `/applications/${applicationId}`;
      await api().patch(url).set(bearer(acc.student2.token)).send({ comment: 'ajeno' }).expect(403);
      await api().patch(url).set(bearer(acc.student1.token)).send({ comment: 'propietario' }).expect(200);
      await api().patch(url).set(bearer(acc.reviewer.token)).send({ comment: 'revisor' }).expect(200);
      const res = await api().patch(url).set(bearer(acc.admin.token)).send({ comment: 'admin' }).expect(200);
      expect(res.body.comment).toBe('admin');
    });

    it('CP-29 PATCH con studentId en el cuerpo → 400', async () => {
      const res = await api()
        .patch(`/applications/${applicationId}`)
        .set(bearer(acc.student1.token))
        .send({ studentId: 1 })
        .expect(400);
      expectErrorFormat(res.body, 400);
    });

    it('CP-30 identificador inválido e inexistente → 400 y 404', async () => {
      await api().patch('/applications/abc').set(bearer(acc.student1.token)).send({ comment: 'x' }).expect(400);
      const res = await api()
        .patch('/applications/999999')
        .set(bearer(acc.student1.token))
        .send({ comment: 'x' })
        .expect(404);
      expectErrorFormat(res.body, 404, '/applications/999999');
    });

    it('CP-31 cambiar estado: solicitante, revisor y estado inválido → 403, 200 y 400', async () => {
      const url = `/applications/${applicationId}/status`;
      await api().patch(url).set(bearer(acc.student1.token)).send({ status: 'aprobada' }).expect(403);
      const ok = await api().patch(url).set(bearer(acc.reviewer.token)).send({ status: 'aprobada' }).expect(200);
      expect(ok.body.status).toBe('aprobada');
      await api().patch(url).set(bearer(acc.reviewer.token)).send({ status: 'otro' }).expect(400);
    });
  });

  // ───────────────────────── Integridad ─────────────────────────
  describe('Integridad referencial', () => {
    it('CP-32 eliminar estudiante y beca que tienen solicitudes → 409 y 409', async () => {
      await api().delete(`/students/${studentId}`).set(bearer(acc.admin.token)).expect(409);
      await api().delete(`/scholarships/${scholarshipId}`).set(bearer(acc.admin.token)).expect(409);
    });

    it('CP-33 revisor y admin eliminan la solicitud; luego estudiante y beca → 403, 200, 200 y 200', async () => {
      await api().delete(`/applications/${applicationId}`).set(bearer(acc.reviewer.token)).expect(403);
      await api().delete(`/applications/${applicationId}`).set(bearer(acc.admin.token)).expect(200);
      await api().delete(`/students/${studentId}`).set(bearer(acc.admin.token)).expect(200);
      await api().delete(`/scholarships/${scholarshipId}`).set(bearer(acc.admin.token)).expect(200);
    });
  });
});
