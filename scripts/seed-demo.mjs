#!/usr/bin/env node
/**
 * Datos de demostración para la defensa. Usa solo la API (Node 18+, sin
 * dependencias). Crea tres cuentas, becas, un estudiante y una solicitud.
 *
 *   node scripts/seed-demo.mjs [--promote]
 *
 * Variables opcionales: API_URL (por defecto http://localhost:5500).
 *
 * El rol admin no se puede pedir por la API (decisión de seguridad de la
 * Etapa 3): hay que promover una cuenta en la base de datos. Con --promote el
 * script lo hace con `docker compose exec db psql` (requiere Compose en marcha
 * y el archivo .env.docker). Sin la opción, imprime el comando para ejecutarlo
 * a mano.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const API = (process.env.API_URL ?? 'http://localhost:5500').replace(/\/$/, '');
// Para un entorno publicado, define DEMO_PASSWORD con una clave propia.
const PASSWORD = process.env.DEMO_PASSWORD ?? 'Prueba123!';
const ACCOUNTS = {
  admin: 'demo.admin@example.com',
  reviewer: 'demo.revisor@example.com',
  student: 'demo.estudiante@example.com',
};

async function call(method, path, { token, body } = {}) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    /* respuesta no JSON */
  }
  return { status: res.status, data };
}

function must(res, ok, what) {
  if (!ok.includes(res.status)) {
    throw new Error(`${what}: la API respondió ${res.status} ${JSON.stringify(res.data)}`);
  }
  return res.data;
}

async function register(email) {
  const res = await call('POST', '/auth/register', { body: { email, password: PASSWORD } });
  must(res, [201, 409], `Registrar ${email}`); // 409 = ya existía
}

async function login(email) {
  const res = await call('POST', '/auth/login', { body: { email, password: PASSWORD } });
  return must(res, [200, 201], `Iniciar sesión ${email}`);
}

function envFromFile(name) {
  try {
    const line = readFileSync('.env.docker', 'utf8')
      .split(/\r?\n/)
      .find((l) => l.startsWith(`${name}=`));
    return line?.slice(name.length + 1).trim();
  } catch {
    return undefined;
  }
}

function promoteAdmin(email) {
  const user = envFromFile('DATABASE_USER') ?? 'becas';
  const db = envFromFile('DATABASE_NAME') ?? 'SG_Becas_ULEAM';
  const sql = `UPDATE users SET role = 'admin' WHERE email = '${email}'`;
  execFileSync(
    'docker',
    ['compose', '--env-file', '.env.docker', 'exec', '-T', 'db', 'psql', '-U', user, '-d', db, '-c', sql],
    { stdio: 'inherit' },
  );
  return { user, db, sql };
}

/** Busca por un campo en el listado (para re-ejecuciones del script). */
async function findInList(path, token, field, value) {
  const res = await call('GET', `${path}?page=1&limit=50`, { token });
  return must(res, [200], `Listar ${path}`).items.find((item) => item[field] === value);
}

async function main() {
  for (const email of Object.values(ACCOUNTS)) await register(email);

  let admin = await login(ACCOUNTS.admin);
  if (admin.user.role !== 'admin') {
    if (process.argv.includes('--promote')) {
      promoteAdmin(ACCOUNTS.admin);
      admin = await login(ACCOUNTS.admin);
    } else {
      const user = envFromFile('DATABASE_USER') ?? 'becas';
      const db = envFromFile('DATABASE_NAME') ?? 'SG_Becas_ULEAM';
      console.error(
        `\nFalta promover ${ACCOUNTS.admin} a admin. Ejecuta:\n\n` +
          `  docker compose --env-file .env.docker exec -T db psql -U ${user} -d ${db} ` +
          `-c "UPDATE users SET role = 'admin' WHERE email = '${ACCOUNTS.admin}'"\n\n` +
          `y vuelve a correr este script (o usa: node scripts/seed-demo.mjs --promote).`,
      );
      process.exit(2);
    }
  }

  const reviewerLogin = await login(ACCOUNTS.reviewer);
  must(
    await call('PATCH', `/users/${reviewerLogin.user.id}/role`, {
      token: admin.accessToken,
      body: { role: 'reviewer' },
    }),
    [200],
    'Asignar rol reviewer',
  );
  const reviewer = await login(ACCOUNTS.reviewer); // el token nuevo ya refleja el rol
  const student = await login(ACCOUNTS.student);

  const scholarships = [];
  for (const [name, amount] of [
    ['Beca de Excelencia Académica', 1500],
    ['Beca de Apoyo Socioeconómico', 1200],
  ]) {
    // Reutiliza la beca si ya existe, para no duplicarla al repetir el script.
    const found = await findInList('/scholarships', admin.accessToken, 'name', name);
    if (found) {
      scholarships.push(found);
      continue;
    }
    const res = await call('POST', '/scholarships', {
      token: admin.accessToken,
      body: {
        name,
        description: `${name} (datos de demostración)`,
        amount,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        isActive: true,
      },
    });
    scholarships.push(
      res.status === 409
        ? await findInList('/scholarships', admin.accessToken, 'name', name)
        : must(res, [201], `Crear beca ${name}`),
    );
  }

  const studentEmail = 'maria.zambrano.demo@live.uleam.edu.ec';
  const created = await call('POST', '/students', {
    token: reviewer.accessToken,
    body: {
      firstName: 'María',
      lastName: 'Zambrano',
      nationalId: '1399999999',
      email: studentEmail,
      age: 20,
      career: 'Software',
      semester: 5,
      isActive: true,
    },
  });
  const studentRecord =
    created.status === 409
      ? await findInList('/students', reviewer.accessToken, 'email', studentEmail)
      : must(created, [201], 'Crear estudiante');

  // Vincula la cuenta de estudiante con su registro (solo admin).
  must(
    await call('PATCH', `/students/${studentRecord.id}/user`, {
      token: admin.accessToken,
      body: { userId: student.user.id },
    }),
    [200],
    'Vincular estudiante',
  );

  const application = await call('POST', '/applications', {
    token: student.accessToken,
    body: {
      studentId: studentRecord.id,
      scholarshipId: scholarships[0].id,
      gpa: 9.2,
      income: 650,
      comment: 'Solicitud de demostración',
    },
  });
  must(application, [201, 409], 'Crear solicitud');

  // Segundo estudiante sin cuenta: la cuenta demo no debe poder ver su solicitud.
  const otherEmail = 'carlos.mera.demo@live.uleam.edu.ec';
  const other =
    (await findInList('/students', reviewer.accessToken, 'email', otherEmail)) ??
    must(
      await call('POST', '/students', {
        token: reviewer.accessToken,
        body: {
          firstName: 'Carlos',
          lastName: 'Mera',
          nationalId: '1388888888',
          email: otherEmail,
          age: 22,
          career: 'Software',
          semester: 6,
          isActive: true,
        },
      }),
      [201],
      'Crear segundo estudiante',
    );
  must(
    await call('POST', '/applications', {
      token: reviewer.accessToken,
      body: { studentId: other.id, scholarshipId: scholarships[0].id, gpa: 8.4, income: 800 },
    }),
    [201, 409],
    'Crear solicitud del segundo estudiante',
  );

  console.log('\nDatos de demostración listos.\n');
  console.log(`Contraseña de las tres cuentas: ${PASSWORD}`);
  for (const [role, email] of Object.entries(ACCOUNTS)) console.log(`  ${role.padEnd(9)} ${email}`);
  console.log(`\nBecas: ${scholarships.map((s) => `#${s.id}`).join(', ')} · Estudiante (registro): #${studentRecord.id}`);
  console.log('En la pantalla "Nueva solicitud" usa esos IDs.');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
