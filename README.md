# Sistema de Gestión de Becas ULEAM

Backend desarrollado con **NestJS, TypeScript, TypeORM y PostgreSQL** para administrar los procesos de becas estudiantiles de la Universidad Laica Eloy Alfaro de Manabí (ULEAM).

Proyecto académico de la asignatura **Desarrollo Backend Web con NestJS — Tercera y Cuarta Etapa**.

**Repositorio:** https://github.com/GabrielGL11/proyecto_asw

## Proyecto publicado

- Aplicación: https://proyecto-asw.vercel.app
- API: https://becas-api-tb6o.onrender.com
- Swagger: https://becas-api-tb6o.onrender.com/api/docs

---

## Mejoras posteriores a la entrega

| Mejora | Qué hace |
|---|---|
| Interfaz | Becas en tarjetas, fechas y roles en español, diseño adaptable |
| Cuentas | Registro (`/registro`) y vinculación cuenta–estudiante por el administrador (`/cuentas`) |
| Privacidad | Las consultas exigen sesión; el estudiante solo ve y crea lo suyo |
| Detalle | `/solicitudes/:id` con documentos y seguimiento; guardar una nota actualiza el estado |
| Documentos | Archivo PDF, PNG o JPG (máx. 2 MB, guardado en la base) o enlace |
| Sesión | Cookie `HttpOnly`, cierre con `POST /auth/logout` y protección CSRF |
| Pruebas | 94 unitarias y 38 E2E (Jest), 7 del cliente (Vitest) |

Rutas nuevas: `GET /students/me`, `PATCH /students/:id/user`, `POST /documents/upload`, `GET /documents/:id/file` y `POST /auth/logout`.

**Sesión.** El navegador usa la cookie (`SameSite=Lax`, `Secure` con HTTPS). Las escrituras autenticadas con cookie exigen el encabezado `X-Requested-With: becas-web`. Swagger y otros clientes pueden seguir usando `Authorization: Bearer`.

**Despliegue.** En Vercel, `VITE_API_URL` es `/api` y `client/vercel.json` reenvía esas rutas a Render, para que la cookie sea del mismo sitio. Los datos de demostración usan `DEMO_PASSWORD` en entornos publicados.

---

## 1. Descripción del proyecto

El Sistema de Gestión de Becas ULEAM es una API REST que permite administrar la información relacionada con las becas universitarias y sus procesos asociados.

Los principales recursos del sistema son:

- **Estudiantes (Students):** información de los estudiantes.
- **Becas (Scholarships):** becas disponibles y sus características.
- **Solicitudes (Applications):** solicitudes presentadas por los estudiantes.
- **Documentos (Documents):** documentos asociados a las solicitudes.
- **Seguimiento (Tracking):** historial y seguimiento de los procesos.
- **Usuarios (Users):** cuentas utilizadas para la autenticación.

La aplicación utiliza una arquitectura modular de NestJS. PostgreSQL proporciona la persistencia de los datos y TypeORM administra las entidades, las relaciones y las consultas a la base de datos.

El proyecto incorpora operaciones CRUD, validación de datos, manejo de errores HTTP, integridad referencial, filtros, búsquedas, paginación, ordenamiento, migraciones versionadas, autenticación mediante JWT, autorización por roles, documentación Swagger y pruebas automatizadas.

## 2. Objetivos del sistema

- Administrar los recursos relacionados con los procesos de becas.
- Mantener relaciones entre estudiantes, becas, solicitudes, documentos y seguimientos.
- Garantizar la integridad de la información mediante claves foráneas y restricciones.
- Facilitar consultas mediante filtros, búsquedas, ordenamiento y paginación.
- Proteger las operaciones de escritura mediante autenticación JWT.
- Gestionar los cambios de estructura de la base de datos mediante migraciones.
- Validar los datos recibidos y responder con códigos HTTP apropiados.
- Implementar autorización basada en roles y propiedad de recursos.
- Documentar la API con Swagger / OpenAPI.
- Verificar las reglas de negocio mediante pruebas unitarias y pruebas de integración E2E.
- Integrar la API con un cliente web (React, Vite y TypeScript) que consuma flujos reales con sesión, roles y manejo de errores.
- Ejecutar la solución de forma reproducible con Docker y Docker Compose, validarla con integración continua y publicarla o demostrarla.

## 3. Etapas del proyecto

### Etapa 1 — Fundamentos y definición de la API

Se desarrolló la estructura inicial del backend, incluyendo:

- Arquitectura modular con NestJS.
- Módulos para estudiantes, becas, solicitudes, documentos y seguimiento.
- Entidades y DTOs.
- Operaciones CRUD.
- Validaciones mediante `class-validator`.
- `ValidationPipe` global.
- Pipes para validar identificadores.
- Manejo de errores HTTP.
- Integración con PostgreSQL y TypeORM.
- Configuración mediante variables de entorno.
- Pruebas manuales con Thunder Client.

### Etapa 2 — Modelo relacional, consultas y autenticación

Se incorporaron las funcionalidades de la segunda etapa:

- Relaciones `@ManyToOne` y `@OneToMany`.
- Claves foráneas y restricciones de integridad.
- Reglas de eliminación y prevención de solicitudes duplicadas.
- Validación de estudiantes y becas al crear solicitudes.
- Validación de estudiantes activos.
- Consultas de información relacionada.
- Filtros, búsquedas y parámetros de consulta.
- Paginación y metadatos de resultados.
- Ordenamiento mediante `sortBy` y `order`.
- Validación de parámetros de consulta.
- Migraciones versionadas de TypeORM.
- Configuración de persistencia con `synchronize: false`.
- Registro de usuarios y hash de contraseñas mediante bcrypt.
- Inicio de sesión y generación de JWT.
- Estrategia y guard de autenticación.
- Protección de operaciones de escritura.

### Etapa 3 — Autorización, seguridad y arquitectura

Se incorporaron las funcionalidades correspondientes a la tercera etapa:

- JWT con `accessToken`, `GET /auth/me` e identidad segura en `req.user`.
- Roles cerrados (`admin`, `reviewer`, `student`) con `RolesGuard` y `@Roles()`.
- Ruta exclusiva de administración (`/users`) y regla de propiedad en solicitudes.
- CORS por entorno, limitación de solicitudes (`429`) y requisito de HTTPS/TLS.
- Middleware de registro, filtro global de errores e interceptor de tiempo.
- Caso de uso con puerto de repositorio y adaptador TypeORM.
- Respuestas `409` para correos duplicados y eliminaciones con solicitudes asociadas.
- Documentación Swagger / OpenAPI con autenticación Bearer (`/api/docs` y `/api/docs-json`).
- Pruebas unitarias con Jest y repositorios simulados (93 pruebas en 15 archivos).
- Pruebas de integración HTTP con Jest y Supertest (35 pruebas en 5 archivos).
- Configuración independiente para pruebas unitarias y E2E.
- Compilación del proyecto sin errores (`npm run build`).

La migración de las pruebas automatizadas de Vitest a Jest se registró en el commit `1cbd9de`.

### Etapa 4 — Integración web final y despliegue

Se incorporaron las funcionalidades correspondientes a la cuarta etapa:

- Cliente web con React, Vite y TypeScript (`client/`): React Router, cliente HTTP centralizado con Fetch API y Context API para la sesión y el rol.
- Flujos integrados: login, sesión conservada, colección y detalle de becas, escritura según el rol y errores 400, 401, 403 y 404 comprensibles.
- CORS por variables de entorno y Swagger con las URLs local y de producción.
- Dockerfile de la API y del cliente, y Docker Compose con PostgreSQL, migraciones, API y cliente (un único procedimiento de inicio).
- Integración continua con GitHub Actions (instalación, compilación y pruebas).
- Despliegue o demostración del entorno y documentación final (sección 21).

## 4. Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js y npm | Entorno de ejecución y administración de dependencias |
| NestJS | Framework para el desarrollo del backend |
| TypeScript | Lenguaje de programación |
| PostgreSQL | Base de datos relacional |
| TypeORM | Mapeo objeto-relacional, repositorios y migraciones |
| `pg` | Conexión con PostgreSQL |
| `@nestjs/config` | Configuración mediante variables de entorno |
| `class-validator` | Validación de datos |
| `class-transformer` | Transformación de datos |
| Joi | Validación de las variables de entorno al arrancar |
| `@nestjs/jwt` | Generación y manejo de JWT |
| `@nestjs/passport` | Integración de Passport con NestJS |
| `passport-jwt` | Estrategia JWT |
| bcrypt | Hash de contraseñas |
| `@nestjs/throttler` | Limitación de solicitudes |
| `@nestjs/swagger` | Documentación OpenAPI |
| Jest | Framework de pruebas unitarias y E2E |
| ts-jest | Transformación de archivos TypeScript para Jest |
| Supertest | Pruebas de integración mediante peticiones HTTP |
| Thunder Client | Pruebas manuales de la API |
| React | Biblioteca del cliente web (Etapa 4) |
| Vite | Servidor de desarrollo y compilación del cliente |
| React Router | Rutas del cliente y rutas protegidas |
| Fetch API | Comunicación del cliente con la API, mediante un cliente HTTP centralizado |
| Context API | Sesión y rol en el cliente |
| Docker y Docker Compose | Contenedores y ejecución reproducible |
| nginx | Servidor del cliente compilado dentro del contenedor |
| GitHub Actions | Integración continua |

## 5. Arquitectura del sistema

El proyecto utiliza una arquitectura modular que separa las responsabilidades de los controladores, servicios, DTOs, entidades y módulos.

### Estructura general

```text
src/
├── auth/
├── users/
├── students/
├── scholarships/
├── applications/
├── documents/
├── tracking/
├── common/            (filtro de errores, middleware, interceptor)
├── migrations/
├── data-source.ts
├── app.module.ts
├── app.setup.ts
├── swagger.setup.ts
├── app.controller.ts
├── app.service.ts
└── main.ts
```

Cada módulo contiene su controller, service, DTOs y entidad.

### Estructura del repositorio (Etapa 4)

```text
proyecto_asw/
├── src/                       API NestJS
├── test/                      Pruebas E2E
├── client/                    Cliente web (React + Vite + TypeScript)
│   ├── src/                   api/, auth/, components/, hooks/, pages/
│   ├── Dockerfile
│   └── nginx.conf
├── scripts/                   Datos de demostración
├── .github/workflows/ci.yml   Integración continua
├── Dockerfile                 Imagen de la API
├── docker-compose.yml         PostgreSQL + migraciones + API + cliente
├── .env.example
├── .env.docker.example
└── Evidencias/
```

### Responsabilidades

- **Controller:** recibe solicitudes HTTP y define los endpoints.
- **Service:** implementa la lógica de negocio y las operaciones sobre los recursos.
- **DTO:** define y valida los datos de entrada.
- **Entity:** representa la estructura de los datos y sus relaciones.
- **Repository:** permite consultar y modificar los registros mediante TypeORM.
- **Guard:** controla el acceso a las rutas protegidas.
- **Migration:** registra cambios versionados en el esquema de la base de datos.

### Flujo de persistencia

```text
Cliente HTTP
    ↓
Controller
    ↓
Service
    ↓
TypeORM Repository
    ↓
PostgreSQL
```

### Flujo de autenticación

```text
Cliente HTTP
    ↓
POST /auth/login
    ↓
Validación de credenciales
    ↓
Verificación de contraseña con bcrypt
    ↓
Generación de JWT
    ↓
Cliente recibe accessToken y la cookie HttpOnly
    ↓
Cookie (navegador) o Authorization: Bearer (otros clientes)
    ↓
JwtAuthGuard y JwtStrategy
    ↓
Acceso autorizado al endpoint protegido
```

## 6. Modelo relacional

Las entidades principales mantienen las siguientes relaciones:

```text
Student 1:N Application N:1 Scholarship

Application 1:N Document

Application 1:N Tracking
```

### Relaciones entre entidades

**Student — Application**

Un estudiante puede registrar varias solicitudes de becas, pero cada solicitud pertenece a un estudiante.

**Scholarship — Application**

Una beca puede recibir varias solicitudes, pero cada solicitud corresponde a una beca.

**Application — Document**

Una solicitud puede contener varios documentos, y cada documento pertenece a una solicitud.

**Application — Tracking**

Una solicitud puede tener varios registros de seguimiento.

### Claves foráneas y reglas de eliminación

La entidad `Application` mantiene las claves foráneas `studentId` y `scholarshipId`.

Las relaciones entre solicitudes, estudiantes y becas utilizan la regla `ON DELETE RESTRICT`, que impide eliminar estudiantes o becas cuando existen solicitudes relacionadas.

Las relaciones de documentos y seguimientos con sus solicitudes utilizan las reglas de eliminación configuradas en las entidades y migraciones correspondientes.

### Prevención de solicitudes duplicadas

El sistema evita que un mismo estudiante registre más de una solicitud para la misma beca mediante una restricción única compuesta y una validación en el servicio.

Cuando se intenta registrar una solicitud duplicada, la API devuelve:

```text
409 Conflict
```

## 7. Entidades principales

### 7.1. Students

Tabla: `students`.

Campos principales:

```text
id
firstName
lastName
nationalId
email
age
career
semester
isActive
userId (cuenta vinculada, opcional y única)
```

El correo electrónico se encuentra configurado como único.

### 7.2. Scholarships

Tabla: `scholarships`.

Campos principales:

```text
id
name
description
amount
startDate
endDate
isActive
```

Permite administrar las becas disponibles y consultar sus características.

### 7.3. Applications

Tabla: `applications`.

Campos principales:

```text
id
studentId
scholarshipId
gpa
income
comment
status
createdByUserId
```

Estados de las solicitudes:

```text
pendiente
revision
aprobada
rechazada
correccion
```

Reglas de negocio:

- El estudiante debe existir.
- La beca debe existir.
- El estudiante debe estar activo para presentar una nueva solicitud.
- No se permite una solicitud duplicada del mismo estudiante para la misma beca.
- Se validan las relaciones antes de crear la solicitud.
- El propietario (`createdByUserId`) se toma del usuario autenticado, nunca del cuerpo de la petición.

### 7.4. Documents

Tabla: `documents`.

Campos principales:

```text
id
applicationId
name
url
file
fileType
status
```

Estados de los documentos:

```text
pendiente
cargado
observado
aprobado
```

Los documentos están asociados a una solicitud mediante `applicationId`.

### 7.5. Tracking

Tabla: `tracking`.

Campos principales:

```text
id
applicationId
status
comment
createdAt
```

Permite registrar y consultar el seguimiento de las solicitudes.

### 7.6. Users

Tabla: `users`.

Campos principales:

```text
id
email
password
role
```

Características:

- Correo electrónico único.
- Contraseñas almacenadas mediante hashes generados con bcrypt.
- Registro de usuarios.
- Inicio de sesión con validación de credenciales.
- Generación de tokens JWT para la autenticación.
- Asignación de roles para controlar los permisos.

La entidad configura la contraseña para que no se seleccione en las consultas habituales de TypeORM, salvo cuando el servicio necesita recuperarla expresamente para verificar las credenciales.

## 8. Endpoints de la API

La API utiliza métodos HTTP para consultar, crear, actualizar y eliminar recursos. La columna **Acceso** indica qué se exige en el servidor: `Público`, `JWT` (cualquier usuario autenticado) o `JWT + rol`.

### 8.1. Students

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/students` | Consultar estudiantes | JWT (el estudiante ve solo lo suyo) |
| GET | `/students/:id` | Consultar un estudiante | JWT (el estudiante ve solo lo suyo) |
| GET | `/students/me` | Estudiante vinculado a la cuenta | JWT |
| PATCH | `/students/:id/user` | Vincular una cuenta con un estudiante | JWT + `admin` |
| POST | `/students` | Crear estudiante | JWT + `admin`/`reviewer` |
| PATCH | `/students/:id` | Actualizar estudiante | JWT + `admin`/`reviewer` |
| DELETE | `/students/:id` | Eliminar estudiante (`409` si tiene solicitudes) | JWT + `admin` |

### 8.2. Scholarships

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/scholarships` | Consultar becas | Público |
| GET | `/scholarships/:id` | Consultar una beca | Público |
| POST | `/scholarships` | Crear beca | JWT + `admin` |
| PATCH | `/scholarships/:id` | Actualizar beca | JWT + `admin` |
| DELETE | `/scholarships/:id` | Eliminar beca (`409` si tiene solicitudes) | JWT + `admin` |

### 8.3. Applications

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/applications` | Consultar solicitudes | JWT (el estudiante ve solo lo suyo) |
| GET | `/applications/:id` | Consultar una solicitud | JWT (el estudiante ve solo lo suyo) |
| GET | `/applications/student/:studentId` | Solicitudes de un estudiante | JWT (el estudiante ve solo lo suyo) |
| GET | `/applications/scholarship/:scholarshipId` | Solicitudes de una beca | JWT (el estudiante ve solo lo suyo) |
| POST | `/applications` | Crear solicitud (el usuario queda como propietario) | JWT |
| PATCH | `/applications/:id` | Actualizar solicitud (`403` si no es admin, revisor ni propietario) | JWT + propiedad |
| PATCH | `/applications/:id/status` | Cambiar estado | JWT + `admin`/`reviewer` |
| DELETE | `/applications/:id` | Eliminar solicitud | JWT + `admin` |

`PATCH /applications/:id` ya no permite cambiar `studentId` ni `scholarshipId`: el DTO los rechaza con `400`.

### 8.4. Documents

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/documents` | Consultar documentos | JWT (el estudiante ve solo lo suyo) |
| GET | `/documents/:id` | Consultar un documento | JWT (el estudiante ve solo lo suyo) |
| GET | `/documents/application/:applicationId` | Documentos de una solicitud | JWT (el estudiante ve solo lo suyo) |
| POST | `/documents` | Crear documento con enlace (el estudiante solo en lo suyo) | JWT |
| POST | `/documents/upload` | Crear documento con archivo PDF, PNG o JPG (máx. 2 MB) | JWT |
| GET | `/documents/:id/file` | Descargar el archivo | JWT (el estudiante ve solo lo suyo) |
| PATCH | `/documents/:id` | Actualizar documento | JWT + `admin`/`reviewer` |
| PATCH | `/documents/:id/status` | Cambiar estado | JWT + `admin`/`reviewer` |
| DELETE | `/documents/:id` | Eliminar documento | JWT + `admin`/`reviewer` |

### 8.5. Tracking

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/tracking` | Consultar seguimientos | JWT (el estudiante ve solo lo suyo) |
| GET | `/tracking/:id` | Consultar un seguimiento | JWT (el estudiante ve solo lo suyo) |
| GET | `/tracking/application/:applicationId` | Seguimiento de una solicitud | JWT (el estudiante ve solo lo suyo) |
| POST | `/tracking` | Crear seguimiento | JWT + `admin`/`reviewer` |
| PATCH | `/tracking/:id` | Actualizar seguimiento | JWT + `admin`/`reviewer` |
| DELETE | `/tracking/:id` | Eliminar seguimiento | JWT + `admin`/`reviewer` |

**Propiedad:** el administrador vincula cada cuenta con su estudiante. Un `student` solo crea y consulta sus propios datos; `reviewer` y `admin` consultan todos.

### 8.6. Auth

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| POST | `/auth/register` | Registrar usuario (siempre con rol `student`) | Público |
| POST | `/auth/login` | Iniciar sesión (máx. 5 por minuto, luego `429`) | Público |
| POST | `/auth/logout` | Cerrar sesión (borra la cookie) | Público |
| GET | `/auth/me` | Identidad autenticada (`id`, `email`, `role`) | JWT |

### 8.7. Users (administración)

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/users` | Listar usuarios | JWT + `admin` |
| PATCH | `/users/:id/role` | Cambiar el rol de un usuario | JWT + `admin` |

### 8.8. Ruta principal

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/` | Verificar la respuesta principal de la API | Público |

### 8.9. Documentación Swagger

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/docs` | Interfaz Swagger UI | Público |
| GET | `/api/docs-json` | Contrato OpenAPI en JSON | Público |

El registro y el inicio de sesión son públicos porque permiten obtener las credenciales necesarias para acceder a las operaciones protegidas.

## 9. Búsquedas, filtros, ordenamiento y paginación

Los módulos de consulta utilizan DTOs específicos para definir los parámetros admitidos y validar sus valores.

### Parámetros de consulta

Según el recurso, se admiten parámetros como:

- `search`: búsqueda por texto.
- `career`: filtro por carrera.
- `semester`: filtro por semestre.
- `isActive`: filtro por estado de actividad.
- `studentId`: filtro por estudiante.
- `scholarshipId`: filtro por beca.
- `applicationId`: filtro por solicitud.
- `status`: filtro por estado.
- `activeOnly`: filtro relacionado con el estado activo del estudiante en las solicitudes.
- `page`: número de página.
- `limit`: cantidad de registros por página.
- `sortBy`: campo permitido para ordenar.
- `order`: orden ascendente `ASC` o descendente `DESC`.

Los parámetros disponibles dependen del módulo. Los campos de ordenamiento se limitan a los permitidos por cada consulta.

### Ejemplo de consulta de becas

```http
GET /scholarships?search=beca&isActive=true&page=1&limit=5&sortBy=name&order=ASC
```

### Ejemplo de consulta de solicitudes

```http
GET /applications?studentId=1&scholarshipId=1&status=pendiente&page=1&limit=5&sortBy=gpa&order=DESC
```

### Paginación

El parámetro `page` indica la página solicitada y `limit` determina la cantidad máxima de registros por página. Se estableció un límite máximo de 50 registros por página.

La respuesta paginada utiliza una estructura con registros y metadatos:

```json
{
  "items": [],
  "meta": {
    "total": 2,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

Los campos significan:

- `items`: registros devueltos.
- `total`: total de registros que cumplen los filtros.
- `page`: página actual.
- `limit`: cantidad máxima de registros por página.
- `totalPages`: número total de páginas.

Los valores fuera de los límites y los parámetros no permitidos se rechazan mediante las validaciones configuradas.

## 10. Validación y manejo de errores HTTP

La aplicación utiliza un `ValidationPipe` global configurado para transformar los valores de entrada, validar los DTOs y rechazar propiedades no permitidas.

```ts
app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
);
```

### Códigos HTTP utilizados

| Código | Significado |
|---|---|
| `400 Bad Request` | Datos de entrada o parámetros inválidos |
| `401 Unauthorized` | Credenciales incorrectas o autenticación no válida |
| `403 Forbidden` | Identidad válida sin permiso (rol o propiedad) |
| `404 Not Found` | Recurso inexistente |
| `409 Conflict` | Conflicto: correo duplicado, solicitud duplicada o eliminación de un recurso con solicitudes asociadas |
| `429 Too Many Requests` | Se superó el límite de solicitudes |
| `500 Internal Server Error` | Error inesperado (sin detalles internos en la respuesta) |

Todas las respuestas de error tienen la misma forma mediante el filtro global `HttpErrorFilter`:

```json
{
  "statusCode": 404,
  "error": "Not Found",
  "message": "No se encontró el estudiante con ID 999",
  "path": "/students/999",
  "timestamp": "2026-11-16T15:00:00.000Z"
}
```

Los servicios utilizan excepciones de NestJS para gestionar los errores y devolver respuestas HTTP apropiadas.

## 11. Configuración de PostgreSQL y variables de entorno

La aplicación utiliza PostgreSQL como sistema de persistencia.

Configuración local de referencia:

```text
Host: localhost
Puerto: 5432
Base de datos: SG_Becas_ULEAM
Usuario: postgres
```

Las credenciales se configuran mediante variables de entorno. El archivo `.env` debe mantenerse local y excluido del repositorio.

### Variables de entorno

El archivo `.env.example` sirve como plantilla para configurar el entorno local:

```env
NODE_ENV=development
PORT=5500

DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=SG_Becas_ULEAM
DATABASE_USER=postgres
DATABASE_PASSWORD=replace-with-your-local-password

JWT_SECRET=replace-with-a-random-secret-of-at-least-32-characters
JWT_EXPIRES_IN=3600

CORS_ORIGINS=http://localhost:5173

# Opcional (Etapa 4): URL pública de la API para Swagger
# PUBLIC_API_URL=https://tu-api.ejemplo.com
```

`CORS_ORIGINS` admite varios orígenes separados por coma. Solo esos orígenes podrán leer respuestas desde un navegador.

Los valores anteriores son ejemplos. Cada integrante debe configurar sus propias credenciales y un secreto JWT privado.

**No se deben publicar contraseñas reales, tokens activos ni secretos en el repositorio o en las capturas de evidencia.**

### Configuración de TypeORM

La configuración de entrega utiliza:

```ts
synchronize: false
```

De esta forma, TypeORM no modifica automáticamente el esquema de la base de datos al iniciar la aplicación. Los cambios estructurales se gestionan mediante migraciones versionadas.

## 12. Migraciones de TypeORM

Las migraciones permiten crear y modificar el esquema de PostgreSQL de forma controlada y reproducible.

La fuente de datos está definida en:

```text
src/data-source.ts
```

Las migraciones del proyecto se encuentran en:

```text
src/migrations/
```

Entre las migraciones implementadas se encuentran:

- `1791676800000-InitialSchema.ts`: crea el esquema inicial de estudiantes, becas, solicitudes, documentos y seguimiento.
- `1791725363913-CreateUsersTable.ts`: crea la tabla de usuarios.
- `AddRolesAndApplicationOwner`: incorpora los roles de usuario y la propiedad de las solicitudes.
- `AddStudentUser`: vincula cada estudiante con una cuenta.
- `AddDocumentFile`: guarda el archivo de cada documento.

### Comandos de migración

Consultar el historial:

```bash
npx typeorm-ts-node-esm migration:show -d src/data-source.ts
```

Ejecutar las migraciones pendientes:

```bash
npm run migration:run
```

Revertir la última migración:

```bash
npm run migration:revert
```

Generar una migración:

```bash
npm run migration:generate -- src/migrations/NombreMigracion
```

Los comandos deben ejecutarse con la configuración de base de datos correcta. Antes de generar o ejecutar migraciones, se debe comprobar que `DATABASE_NAME` apunta a la base de datos deseada.

### Verificación

La ejecución de las migraciones se comprobó en una base de datos de prueba independiente. El historial mostró las migraciones iniciales como ejecutadas:

```text
[X] 1 InitialSchema1791676800000
[X] 2 CreateUsersTable1791725363913
```

La migración `AddRolesAndApplicationOwner` corresponde a los cambios de la tercera etapa y se aplica mediante `npm run migration:run`. Las pruebas E2E recrean la base `_test` aplicando las migraciones reales en cada archivo de prueba, por lo que también la verifican. En Docker, el servicio `migrate` aplicó las tres migraciones en una sola transacción.

## 13. Registro y autenticación JWT

El sistema utiliza bcrypt para proteger las contraseñas y JWT para autenticar las peticiones a las rutas protegidas.

### Registro de usuario

Endpoint:

```http
POST /auth/register
Content-Type: application/json
```

Ejemplo de cuerpo:

```json
{
  "email": "usuario@example.com",
  "password": "Prueba123!"
}
```

El correo debe ser único. El sistema almacena el hash de la contraseña, no la contraseña en texto plano.

### Inicio de sesión

Endpoint:

```http
POST /auth/login
Content-Type: application/json
```

Ejemplo de cuerpo:

```json
{
  "email": "usuario@example.com",
  "password": "Prueba123!"
}
```

Con credenciales válidas, la API devuelve un token JWT y una representación segura del usuario:

```json
{
  "accessToken": "<token_jwt>",
  "user": {
    "id": 1,
    "email": "usuario@example.com",
    "role": "student"
  }
}
```

El payload del token contiene solo `sub` y `email` (sin contraseña, hash ni rol). El rol se consulta en la base de datos en cada solicitud, por lo que un cambio de rol surte efecto de inmediato. Con credenciales incorrectas responde `401` sin emitir token.

`GET /auth/me` con el encabezado `Authorization: Bearer <token>` devuelve la identidad autenticada.

### Uso del token

Para realizar una petición a una ruta protegida, se envía el token en el encabezado:

```http
Authorization: Bearer <token_jwt>
```

`JwtAuthGuard` y `JwtStrategy` verifican la autenticación antes de permitir el acceso. El navegador no usa este encabezado: envía la cookie `HttpOnly` que entrega el inicio de sesión.

### Pruebas de autenticación realizadas

Se comprobaron los siguientes comportamientos:

- Registro de usuarios.
- Rechazo de correos duplicados.
- Rechazo de credenciales incorrectas con `401 Unauthorized`.
- Rechazo de solicitudes a rutas protegidas sin autenticación.
- Rechazo de tokens inválidos.
- Verificación de la identidad autenticada.
- Comprobación de que la respuesta de autenticación no expone contraseñas.

Estos comportamientos cuentan con cobertura mediante pruebas unitarias y pruebas E2E.

## 14. Pruebas automatizadas y compilación

El proyecto utiliza **Jest** como framework de pruebas automatizadas y **Supertest** para realizar pruebas de integración HTTP.

La estrategia de pruebas se divide en pruebas unitarias y pruebas end-to-end (E2E).

### 14.1. Pruebas unitarias

Se implementaron pruebas unitarias con Jest para verificar los servicios, casos de uso, guards, filtros y controladores. Los repositorios se sustituyen por objetos simulados (*mocks*), lo que permite comprobar las reglas de negocio sin depender de una conexión real a PostgreSQL.

La cobertura contempla operaciones CRUD, validaciones, reglas de integridad, permisos, propiedad de recursos y manejo de errores.

| Módulo | Pruebas | Casos principales |
|---|---:|---|
| StudentsService | 13 | CRUD, filtros, paginación, correo duplicado y eliminación con solicitudes asociadas. |
| ScholarshipsService | 10 | CRUD, filtros, paginación y restricciones de eliminación. |
| ApplicationsService | 16 | Creación de solicitudes, estudiante inactivo, beca inexistente y solicitudes duplicadas. |
| UpdateApplicationUseCase | 6 | Propiedad de solicitudes, permisos de administrador y revisor, errores 403 y 404. |
| DocumentsService | 15 | Creación, validación de solicitudes, estados, filtros y paginación. |
| TrackingService | 13 | Creación, ordenamiento por fecha, filtros y paginación. |
| AuthService | 5 | Registro, hash de contraseñas, correos duplicados e inicio de sesión. |
| RolesGuard | 4 | Autorización según los roles permitidos y usuario autenticado. |
| HttpErrorFilter | 3 | Formato uniforme de errores, validaciones y ocultamiento de detalles internos. |
| Controladores y AppController | 6 | Instanciación de controladores y respuesta principal de la API. |
| **Total ejecutado** | **93** | **15 archivos de prueba.** |

La tabla detalla 91 de las 93 pruebas ejecutadas; el total de 93 corresponde al resultado de `npm test` en el cierre de la etapa.

**Configuración:**

- `jest.config.mjs`: configuración de Jest para pruebas unitarias.
- `ts-jest`: transformación de archivos TypeScript.
- Los repositorios se simulan mediante mocks para aislar la lógica de negocio.

Ejecutar las pruebas unitarias:

```bash
npm test
```

### 14.2. Pruebas de integración E2E

Se implementaron pruebas end-to-end mediante **Jest y Supertest**. Estas pruebas levantan la aplicación NestJS y realizan peticiones HTTP para comprobar el comportamiento de los endpoints, las validaciones, los roles y las respuestas del servidor.

Se ejecutan sobre una base de datos independiente (`_test`), que se crea y se recrea con las migraciones reales en cada archivo de prueba. La configuración transversal (`configureApp`) se comparte con `main.ts`, de modo que las pruebas ejercitan los mismos pipes, filtros e interceptores que la aplicación real.

La configuración E2E es independiente de las pruebas unitarias:

- `jest-e2e.config.mjs`: configuración de Jest para pruebas E2E.
- `tsconfig.jest.json`: configuración de TypeScript para compilar las pruebas en CommonJS.
- `Supertest`: permite enviar peticiones HTTP a la aplicación durante las pruebas.
- `THROTTLE_DISABLED=true`: desactiva la limitación de solicitudes en las pruebas que no la verifican.

Los archivos de prueba E2E cubren, entre otros, los roles y permisos sobre estudiantes (`roles-students.e2e-spec.ts`), la documentación Swagger (`swagger.e2e-spec.ts`) y la limitación de solicitudes (`throttle.e2e-spec.ts`).

Ejecutar las pruebas E2E:

```bash
npm run test:e2e
```

### 14.3. Resultados de ejecución

Resultados de las ejecuciones realizadas el 30/11/2026 y verificados de nuevo desde una copia limpia en la cuarta etapa:

| Indicador | Resultado |
|---|---:|
| Archivos de pruebas unitarias aprobados | 15 de 15 |
| Pruebas unitarias aprobadas | 93 de 93 |
| Pruebas unitarias fallidas | 0 |
| Archivos de pruebas E2E aprobados | 5 de 5 |
| Pruebas E2E aprobadas | 35 de 35 |
| Pruebas E2E fallidas | 0 |
| Compilación (`npm run build`) | Exitosa (código de salida 0) |

### 14.4. Compilación

La compilación del proyecto se realiza mediante TypeScript y el comando:

```bash
npm run build
```

La compilación finalizó sin errores (código de salida `0`).

Las pruebas unitarias permiten verificar de manera aislada las reglas de negocio, mientras que las pruebas E2E comprueban la interacción HTTP con la aplicación. Ambas estrategias complementan las pruebas manuales realizadas con Thunder Client.

## 15. Instalación y ejecución

### Requisitos previos

- Node.js y npm instalados.
- PostgreSQL instalado y en ejecución.
- Acceso a una base de datos PostgreSQL.
- Git para clonar el repositorio.

### Clonar el repositorio

```bash
git clone https://github.com/GabrielGL11/proyecto_asw.git
cd proyecto_asw
```

### Instalar dependencias

```bash
npm install
```

### Configurar el entorno

Crear un archivo `.env` tomando como referencia `.env.example`.

Configurar las variables de conexión a PostgreSQL y el secreto JWT. Verificar que la base de datos seleccionada sea la correcta antes de ejecutar las migraciones.

### Aplicar las migraciones

```bash
npm run migration:run
```

### Iniciar el servidor

Modo desarrollo:

```bash
npm run start:dev
```

Modo normal:

```bash
npm run start
```

Modo producción, después de compilar:

```bash
npm run build
npm run start:prod
```

La dirección local prevista para el servidor es:

```text
http://localhost:5500
```

El puerto efectivo depende de la configuración de entorno utilizada.

### Documentación Swagger

Durante el desarrollo, la documentación de la API está disponible en:

```text
http://localhost:5500/api/docs
```

El contrato OpenAPI en JSON se encuentra en `http://localhost:5500/api/docs-json`. Para probar los endpoints protegidos, se pulsa **Authorize** y se pega el `accessToken` obtenido en `POST /auth/login`.

El puerto efectivo depende de la configuración del entorno.

## 16. Comandos de comprobación

| Propósito | Comando |
|---|---|
| Iniciar en desarrollo | `npm run start:dev` |
| Compilar el proyecto | `npm run build` |
| Ejecutar pruebas unitarias | `npm test` |
| Ejecutar pruebas unitarias con detalle | `npm test -- --verbose` |
| Ejecutar pruebas E2E | `npm run test:e2e` |
| Ejecutar migraciones | `npm run migration:run` |
| Revertir última migración | `npm run migration:revert` |
| Consultar migraciones | `npx typeorm-ts-node-esm migration:show -d src/data-source.ts` |
| Iniciar el cliente web (en `client/`) | `npm run dev` |
| Compilar el cliente web (en `client/`) | `npm run build` |
| Iniciar todo con Docker | `docker compose --env-file .env.docker up --build` |
| Detener Docker y borrar los datos | `docker compose --env-file .env.docker down -v` |
| Ejecutar pruebas del cliente (en `client/`) | `npm test` |
| Cargar datos de demostración | `node scripts/seed-demo.mjs --promote` |

Las pruebas unitarias utilizan Jest y las pruebas E2E utilizan Jest junto con Supertest. La configuración de cada tipo de prueba se mantiene independiente.

## 17. Evidencias del proyecto

Las evidencias de las entregas se organizan en carpetas dentro del repositorio:

```text
Evidencias/
├── Evidencias Entrega 1/
├── Evidencias Entrega 2/
├── Evidencias Entrega 3/
│   ├── 01_Semana08_Usuarios_Autenticacion/
│   ├── 02_Semana09_JWT/
│   ├── 03_Semana10_Autorizacion_Seguridad/
│   ├── 04_Semana11_Arquitectura_Transversal/
│   └── 05_Cierre_Etapa3_Swagger_Pruebas/
└── Evidencias Entrega 4/
    ├── 01_Cliente_Web/
    ├── 02_Contenedores_y_CI/
    ├── 03_API_y_Despliegue/
    └── 04_Equipo_y_Repositorio/
```

Las evidencias de la tercera etapa (68 capturas) incluyen:

- Registro, hash bcrypt, correo único y login con mensaje genérico (semana 8).
- JWT: `accessToken`, payload mínimo, `/auth/me`, tokens inválidos o vencidos y rutas de negocio protegidas (semana 9).
- Roles, autorización, propiedad de solicitudes, CORS, limitación de solicitudes (`429`) y requisito HTTPS/TLS (semana 10).
- Errores uniformes, middleware, filtro global, interceptor, estructura en capas, puerto y adaptador, y respuestas `409` (semana 11).
- Swagger UI y contrato OpenAPI.
- Ejecución de los 15 archivos de pruebas unitarias con las 93 pruebas aprobadas.
- Ejecución de las 35 pruebas E2E en 5 archivos.
- Compilación del backend sin errores.
- Commits de los tres integrantes.
- Migración `AddRolesAndApplicationOwner`.

Repositorio de evidencias de la tercera etapa:

https://github.com/GabrielGL11/proyecto_asw/tree/etapa3-autorizacion-seguridad/Evidencias/Evidencias%20Entrega%203

Las capturas corresponden a ejecuciones reales y no muestran credenciales, contraseñas, secretos JWT ni tokens activos.

Las evidencias de la cuarta etapa se organizan en `Evidencias/Evidencias Entrega 4/` e incluyen: el cliente web con cada flujo (login, sesión conservada tras recargar, colección, detalle, creación de solicitud y cambio de estado con confirmación), los errores 400, 401, 403 y 404, `docker compose ps` con los servicios en ejecución, el flujo de GitHub Actions en verde, la demostración local con Docker Compose y las pruebas ejecutadas desde una copia limpia. Las capturas no muestran contraseñas, secretos ni tokens activos.

Repositorio de evidencias de la cuarta etapa:

https://github.com/GabrielGL11/proyecto_asw/tree/main/Evidencias/Evidencias%20Entrega%204

## 18. Verificaciones realizadas antes de la entrega

Verificaciones de la tercera etapa:

- [x] Relaciones entre las entidades principales.
- [x] Claves foráneas y restricciones de integridad.
- [x] Prevención de solicitudes duplicadas.
- [x] Consultas con filtros, paginación y ordenamiento.
- [x] Migraciones verificadas en una base de prueba independiente.
- [x] Configuración de TypeORM con `synchronize: false`.
- [x] Registro, login y autenticación JWT.
- [x] Roles `admin`, `reviewer` y `student`.
- [x] Protección de rutas mediante guards.
- [x] Validación de propiedad de solicitudes.
- [x] Manejo uniforme de errores HTTP.
- [x] CORS por entorno y limitación de solicitudes (`429`).
- [x] Documentación Swagger / OpenAPI.
- [x] Migración de pruebas automatizadas de Vitest a Jest.
- [x] 15 archivos de pruebas unitarias aprobados.
- [x] 93 pruebas unitarias aprobadas.
- [x] Configuración independiente para pruebas E2E.
- [x] 35 pruebas E2E aprobadas en 5 archivos.
- [x] Verificación final de compilación mediante `npm run build`.
- [x] Archivo `.env` excluido del repositorio.
- [x] Tabla de endpoints contrastada con los controladores y guards.
- [x] Documentación de instalación, configuración y ejecución actualizada.
- [x] Evidencias de la etapa organizadas en 5 carpetas (68 capturas).

## 19. Autorización y seguridad (Etapa 3)

La autenticación responde «¿quién eres?»; la autorización, «¿puedes hacer esto aquí y ahora?». Ambas se aplican en el servidor.

### Roles

| Rol | Descripción |
|---|---|
| `student` | Valor por defecto de toda cuenta nueva (menor privilegio). Crea solicitudes y modifica las suyas. |
| `reviewer` | Personal del comité de becas: gestiona estudiantes, estados, documentos y seguimiento. |
| `admin` | Administra becas, usuarios, roles y eliminaciones. |

El rol **nunca** se acepta en el registro: `POST /auth/register` rechaza cualquier campo `role` (`400`). Solo un administrador cambia roles con `PATCH /users/:id/role`.

### Matriz de acceso

| Acción | Sin token | student ajeno | student propietario | reviewer | admin |
|---|---|---|---|---|---|
| `PATCH /applications/:id` | 401 | 403 | 200 | 200 | 200 |
| `PATCH /applications/:id/status` | 401 | 403 | 403 | 200 | 200 |
| `DELETE /applications/:id` | 401 | 403 | 403 | 403 | 200 |
| `POST/PATCH/DELETE /scholarships` | 401 | 403 | 403 | 403 | 200 |
| `GET /users`, `PATCH /users/:id/role` | 401 | 403 | 403 | 403 | 200 |

### Propiedad de recursos

`POST /applications` guarda en `createdByUserId` el id del usuario autenticado (nunca se toma del cuerpo).

`UpdateApplicationUseCase` permite modificar una solicitud solo a un administrador, un revisor o a su propietario; en otro caso lanza `403`.

Las solicitudes creadas antes de esta etapa no tienen propietario y solo las modifican `admin` y `reviewer`.

### Crear el primer administrador

Registra una cuenta con `POST /auth/register` y promuévela directamente en la base de datos (después podrá asignar roles por la API):

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

### CORS

`app.enableCors` admite únicamente los orígenes de `CORS_ORIGINS`, los métodos `GET, POST, PATCH, DELETE` y los encabezados `Content-Type`, `Authorization` y `X-Requested-With`, con `credentials: true` para la cookie.

CORS **no** es autorización: no impide llamadas desde Postman, Thunder Client o un servidor; por eso JWT y roles se siguen exigiendo.

### Limitación de solicitudes

`@nestjs/throttler` aplica un límite global de 60 solicitudes por minuto por IP y uno más estricto en `POST /auth/login`: 5 por minuto.

El sexto intento recibe `429 Too Many Requests` sin revelar si el correo o la contraseña eran correctos.

### HTTPS / TLS (requisito de producción)

En desarrollo se usa `http://localhost`. **En producción la API debe servirse únicamente por HTTPS/TLS**, normalmente con terminación TLS en un proxy, balanceador o la plataforma de despliegue.

Sin HTTPS un token Bearer puede ser interceptado aunque su firma sea válida.

Los secretos (`JWT_SECRET`, credenciales de base de datos) viven solo en variables de entorno del servidor y nunca en el repositorio.

## 20. Arquitectura y componentes transversales (Etapa 3)

### Componentes transversales

| Componente | Archivo | Función |
|---|---|---|
| Middleware | `src/common/middleware/request-logger.middleware.ts` | Registra método, ruta, estado y duración. No registra encabezados, cuerpos ni tokens. |
| Filter global | `src/common/filters/http-error.filter.ts` | Respuesta de error uniforme; no expone trazas ni SQL (los errores inesperados salen como `500` genérico). |
| Interceptor | `src/common/interceptors/timing.interceptor.ts` | Añade el encabezado `X-Response-Time`. |
| Pipes | `ValidationPipe` global y `ParseXxxIdPipe` | Validan DTOs e identificadores (`400`). |

Todos se registran una sola vez en `src/app.setup.ts` (`configureApp`), que utilizan tanto `main.ts` como las pruebas E2E.

### Módulo en capas: Applications (actualizar solicitud)

```text
ApplicationsController            ← HTTP (rutas, guards, DTOs)
        ↓
UpdateApplicationUseCase          ← regla de negocio + propiedad
        ↓
ApplicationRepository (puerto)    ← src/applications/domain/application.repository.ts
        ↓
TypeOrmApplicationRepository      ← adaptador técnico (TypeORM)
        ↓
PostgreSQL
```

- Si cambia la regla «solo el propietario puede editar», cambia **`UpdateApplicationUseCase`**.
- Si se reemplaza TypeORM, cambia **`TypeOrmApplicationRepository`**.
- El controlador conserva el contrato HTTP.

### Migración de la etapa

`AddRolesAndApplicationOwner` crea el tipo `users_role_enum`, la columna `users.role` (por defecto `student`) y `applications.createdByUserId` con su clave foránea (`ON DELETE SET NULL`).

Aplicar con:

```bash
npm run migration:run
```

### Verificaciones de la Etapa 3

- [x] Configuración de roles y autorización.
- [x] Validación de propiedad de solicitudes.
- [x] Componentes transversales implementados.
- [x] Migración de pruebas de Vitest a Jest.
- [x] 93 pruebas unitarias aprobadas (15 archivos).
- [x] Configuración de pruebas E2E con Jest y Supertest.
- [x] 35 pruebas E2E aprobadas (5 archivos).
- [x] Comprobación final de compilación (`npm run build`).
- [x] Aplicación de la migración `AddRolesAndApplicationOwner`.
- [x] Evidencias finales de la etapa subidas al repositorio.

## 21. Integración web, contenedores y despliegue (Etapa 4)

La cuarta etapa integra la API con un cliente web mínimo y la vuelve reproducible, verificable y publicable. El foco de evaluación sigue siendo la calidad del backend y su integración real.

### 21.1. Requisitos de la etapa y dónde se cumplen

| Requisito de la guía | Cumplimiento | Dónde está |
|---|---|---|
| 1. Continuidad y correcciones | Se conservan las etapas 1 a 3; el repositorio inicia y pasa sus pruebas desde una copia limpia | `npm ci`, `npm test`, `npm run test:e2e` |
| 2. Cliente web acordado | React, Vite y TypeScript; React Router; Fetch API mediante un cliente HTTP centralizado; Context API para sesión y rol | `client/` |
| 3. Flujos integrados | Login, sesión conservada, colección y detalle, escritura según el rol y errores 400/401/403/404 comprensibles | `client/src/pages/`, `client/src/auth/`, `client/src/components/ErrorBanner.tsx` |
| 4. Contrato y CORS | CORS por `CORS_ORIGINS`; Swagger con servidor local y de producción; URLs documentadas | `src/app.setup.ts`, `src/swagger.setup.ts`, sección 21.4 |
| 5. Contenedores | Dockerfile de la API, Dockerfile del cliente y Docker Compose con PostgreSQL, migraciones, API y cliente; un único procedimiento de inicio | `Dockerfile`, `client/Dockerfile`, `docker-compose.yml`, sección 21.6 |
| 6. Integración continua | GitHub Actions: instala, compila y prueba | `.github/workflows/ci.yml`, sección 21.8 |
| 7. Despliegue y entrega | API en Render y cliente en Vercel; demostrables también con Docker Compose; variables, migraciones, pasos, arquitectura y responsabilidades documentados | secciones 21.9 y 21.11 |

### 21.2. Arquitectura final

```text
Navegador ──► Cliente web (React + Vite + TS)  ──fetch + cookie──►  API NestJS  ──TypeORM──►  PostgreSQL
              :5173 (desarrollo) / :8080 (Docker, nginx)             :5500                      :5432
```

- **Cliente web** (`client/`): interfaz mínima que consume la API; no contiene reglas de negocio.
- **API NestJS:** la de las etapas anteriores (JWT, roles, filtro global de errores, Swagger y limitación de solicitudes). La autorización real se decide siempre en el servidor.
- **Contenedores:** `db` (PostgreSQL) → `migrate` (aplica las migraciones y termina) → `api` → `web` (nginx con el cliente compilado).
- **CI:** valida la API, el cliente y la construcción de las imágenes.

### 21.3. Cliente web

**Tecnologías:** React 18, Vite, TypeScript, React Router y Fetch API. No se evalúa diseño visual avanzado. Las becas se muestran en tarjetas, las fechas y los roles aparecen en español y el diseño se ajusta a pantallas pequeñas.

| Ruta | Pantalla | Acceso |
|---|---|---|
| `/login` | Inicio de sesión, con botón para mostrar u ocultar la contraseña | Público |
| `/becas` | Colección paginada de becas | Público |
| `/becas/:id` | Detalle de una beca y acceso a «Solicitar esta beca» | Público |
| `/solicitudes` | Crear solicitud y listado con cambio de estado | Protegida (requiere sesión) |
| `/solicitudes/:id` | Documentos y seguimiento | Protegida |
| `/registro` | Crear cuenta | Público |
| `/cuentas` | Vincular cuentas con estudiantes | Solo administrador |
| `*` | Página «no encontrada» del cliente | Público |

**Piezas principales**

- `src/api/http.ts`: **único archivo que llama a `fetch`**. Envía la cookie de sesión y el encabezado anti CSRF, interpreta la forma uniforme de error de la API y cierra la sesión cuando recibe un `401` con la sesión abierta.
- `src/api/messages.ts`: traduce al español los mensajes de validación de la API (por ejemplo, «gpa must not be less than 0»).
- `src/auth/AuthContext.tsx` (Context API): guarda usuario y rol, ofrece `login` y `logout` y recuerda solo los datos del usuario en `localStorage`; el token vive en una cookie `HttpOnly`.
- `src/components/ProtectedRoute.tsx`: redirige al login a quien no tiene sesión y recuerda a dónde iba.
- `src/components/ErrorBanner.tsx`: muestra los errores **400, 401, 403, 404** (y 409, 429 y fallos de conexión) con un título comprensible.
- `src/pages/ApplicationsPage.tsx`: operaciones de escritura.
  - **Crear solicitud:** cualquier usuario autenticado; un estudiante solo puede elegirse a sí mismo.
  - **Cambiar estado:** en dos pasos. El desplegable solo crea un borrador; el cambio se envía a la API cuando se pulsa **Confirmar cambio** (con opción **Cancelar**). La API solo lo permite a `reviewer` y `admin`; para un estudiante responde `403` y el cliente lo explica.

El cliente oculta o muestra opciones solo por comodidad: **ocultar un botón no es seguridad**. Cada operación se vuelve a validar en la API mediante `RolesGuard` y la regla de propiedad.

### 21.4. URLs

| Entorno | Cliente | API | Swagger |
|---|---|---|---|
| Local (desarrollo) | http://localhost:5173 | http://localhost:5500 | http://localhost:5500/api/docs |
| Local (Docker) | http://localhost:8080 | http://localhost:5500 | http://localhost:5500/api/docs |
| Producción | https://proyecto-asw.vercel.app | https://becas-api-tb6o.onrender.com | https://becas-api-tb6o.onrender.com/api/docs |

Swagger muestra el servidor local y, si se define `PUBLIC_API_URL`, también el de producción. En Render está definida, por lo que Swagger ofrece el servidor «Producción».

### 21.5. Variables de entorno (Etapa 4)

Además de las variables de la sección 11:

| Variable | Dónde | Descripción |
|---|---|---|
| `CORS_ORIGINS` | API | Orígenes del cliente permitidos, separados por coma (en Docker: `http://localhost:8080` y `http://localhost:5173`; en producción, la URL pública del cliente) |
| `PUBLIC_API_URL` | API | Opcional. URL pública de la API; aparece como servidor «Producción» en Swagger |
| `THROTTLE_DISABLED` | API | Solo para pruebas; debe ser `false` en cualquier otro entorno |
| `API_PORT`, `WEB_PORT` | Docker Compose | Puertos publicados en la máquina (por defecto 5500 y 8080) |
| `TRUST_PROXY` | API | Opcional. Cantidad de proxies delante de la API (en Render se usa `1`; con el reenvío de Vercel puede necesitar `2`), para limitar solicitudes según la IP del usuario |
| `VITE_API_URL` | Cliente | URL de la API tal como la ve el **navegador**. Se fija **al compilar** el cliente. En Vercel es `/api` |

Plantillas: `.env.example` (ejecución local), `.env.docker.example` (Docker Compose) y `client/.env.example` (cliente). Los valores reales **no** se suben al repositorio (`.env` y `.env.docker` están excluidos).

### 21.6. Ejecución con Docker (procedimiento único)

```bash
cp .env.docker.example .env.docker      # cambia DATABASE_PASSWORD y JWT_SECRET
docker compose --env-file .env.docker up --build
```

- API: http://localhost:5500 · Swagger: http://localhost:5500/api/docs · Cliente: http://localhost:8080
- Orden de arranque: PostgreSQL (con comprobación de salud) → migraciones → API → cliente.
- Reinicio desde cero (borra los datos): `docker compose --env-file .env.docker down -v`.

**Imagen de la API (`Dockerfile`, tres etapas):** compilación, dependencias de producción y ejecución. La imagen final no contiene código TypeScript ni dependencias de desarrollo y se ejecuta con el usuario `node`, sin privilegios.

**Imagen del cliente (`client/Dockerfile`):** compila con Vite y sirve el resultado con nginx, con redirección a `index.html` para las rutas de React Router.

### 21.7. Ejecución sin Docker

```bash
# API (PostgreSQL local y .env configurado)
npm ci
npm run migration:run
npm run start:dev

# Cliente (en otra terminal)
cd client
npm install
npm run dev          # http://localhost:5173
```

### 21.8. Integración continua

El flujo `.github/workflows/ci.yml` se ejecuta en cada `push` a `main` y en cada Pull Request:

| Job | Qué hace |
|---|---|
| `api` | Levanta un servicio de PostgreSQL, instala (`npm ci`), compila (`npm run build`) y ejecuta las pruebas unitarias y las E2E sobre la base `becas_ci_test` |
| `client` | Instala, prueba (Vitest) y compila el cliente |
| `docker` | Tras aprobar `api` y `client`, inicia Docker Compose, consulta `/scholarships`, `/api/docs-json` y `/login`, registra el estado de los servicios y los detiene |

Los resultados se pueden verificar en la pestaña **Actions** del repositorio. El `JWT_SECRET` del flujo es un valor ficticio exclusivo de CI. El CI compila y ejecuta las pruebas de la API y del cliente (Vitest); no despliega. GitHub Actions aprobó los tres trabajos al integrar el Pull Request #4 en `main` (commit `04c3032`).

### 21.9. Despliegue

| Elemento | Valor |
|---|---|
| Plataforma | Render (API y PostgreSQL) y Vercel (cliente) |
| URL del cliente | https://proyecto-asw.vercel.app |
| URL de la API | https://becas-api-tb6o.onrender.com |
| Swagger | https://becas-api-tb6o.onrender.com/api/docs |
| Fecha de la última verificación | 24/12/2026 |

En el plan gratuito, la API se suspende tras 15 minutos sin uso y la primera petición tarda cerca de un minuto. La base de datos vence el 20/01/2027. En este despliegue de una sola instancia, las migraciones se ejecutan con el comando de arranque del contenedor.

La ejecución local con Docker Compose (sección 21.6) sigue disponible.

Pasos generales para repetir el despliegue en una plataforma pública:

1. Crear la base PostgreSQL y configurar las variables de la API en la plataforma (nunca en el repositorio).
2. Ejecutar las migraciones **antes** de arrancar la API: `node_modules/.bin/typeorm migration:run -d dist/data-source.js`. Con varias instancias conviene hacerlo en un paso aparte para evitar condiciones de carrera.
3. Compilar el cliente con `VITE_API_URL=/api` (reenvío de `client/vercel.json`) y publicarlo.
4. Agregar la URL pública del cliente a `CORS_ORIGINS` y reiniciar la API.
5. Servir la API únicamente por HTTPS (ver sección 19).

### 21.10. Datos de demostración

`scripts/seed-demo.mjs` crea, mediante la propia API, cuentas de demostración con los tres roles, becas, dos estudiantes (uno vinculado) y sus solicitudes. En un entorno publicado se define `DEMO_PASSWORD`. El rol `admin` no puede pedirse por la API (decisión de seguridad de la Etapa 3): la cuenta se promueve en la base de datos, como se describe en la sección 19.

```bash
node scripts/seed-demo.mjs --promote
```

### 21.11. Responsabilidades del equipo

El trabajo de la etapa se divide en tres partes, cada una a cargo de un integrante, que registra su avance mediante commits y Pull Requests propios.

| Parte | Integrante | Responsabilidad | Evidencia verificable | Estado |
|---|---|---|---|---|
| **1. Cliente web** | Anthony Gabriel Guaman Lucio | React Router, cliente HTTP centralizado, sesión y rol, flujos y errores; documento final y evidencias | Rama `feat/cliente-web`: commits `4b5875c`, `65a0dd8`, `6e7f9f8`, `ab30d19`, `bb9e6ee` y `48ad45a`; Pull Request #3 | Completada |
| **2. Contenedores e integración continua** | Jose Gabriel Alava Barcia | Dockerfile, Docker Compose, GitHub Actions y verificación desde una copia limpia | Rama `José`: commits `02a0055` y `32c7574`; Pull Request #4 integrado en `main` (`04c3032`) | Completada |
| **3. API, despliegue y documentación** | Jordan Josue Solorzano Zambrano | CORS, Swagger y configuración por entorno; datos de demostración; despliegue | Rama `etapa4-api-despliegue`: commit `0f7b15d`; Pull Request #6 | Completada |

### 21.12. Verificaciones de la Etapa 4

**Parte 1 — Cliente web** (requisitos 2 y 3 de la guía)

- [x] Cliente React + Vite + TypeScript con React Router, cliente HTTP centralizado y Context API.
- [x] Login y sesión conservada tras recargar la página.
- [x] Colección y detalle de becas.
- [x] Rutas protegidas: sin sesión, `/solicitudes` redirige al login.
- [x] Escritura según el rol: crear solicitud y cambiar estado con confirmación.
- [x] Errores 400, 401, 403 y 404 mostrados de forma comprensible.
- [x] Compilación del cliente sin errores (`npm run build`).

**Parte 2 — Contenedores e integración continua** (requisitos 5 y 6)

- [x] `docker compose --env-file .env.docker up --build` inicia PostgreSQL, migraciones, API y cliente.
- [x] Imágenes de la API y del cliente construidas sin errores.
- [x] Flujo de GitHub Actions en verde (`api`, `client` y `docker`).
- [x] Repositorio verificado desde una copia limpia (`npm ci`, `npm test`, `npm run test:e2e`).

**Parte 3 — API, despliegue y documentación** (requisitos 4 y 7)

- [x] CORS por entorno y Swagger con servidores local y de producción documentados.
- [x] API (y cliente) publicados o demostrables, con las URLs registradas en 21.9.
- [x] Documento Word final y evidencias de la etapa subidos.

### 21.13. Límites conocidos y mejoras futuras

- Detrás de un proxy, la limitación por IP depende de que `TRUST_PROXY` coincida con la cantidad real de proxies; en Render aún debe comprobarse.
- El cliente no renueva el token: al expirar, la sesión se cierra y se pide iniciar sesión de nuevo.
- Las dependencias de producción de la API se actualizaron y `npm audit --omit=dev` no reportó vulnerabilidades el 22/12/2026. Quedan avisos en dependencias de desarrollo y del cliente, pendientes de revisión.

## 22. Registro de cambios

Cambios relevantes del Sistema de Gestión de Becas ULEAM, por etapa.

### [Etapa 4] — Integración web final y despliegue

#### Mejoras posteriores (22/12/2026)
- Becas en tarjetas, fechas y roles en español y ajustes para celular.
- Variable `TRUST_PROXY` para el despliegue detrás de un proxy.
- Dependencias actualizadas; 93 pruebas unitarias y 35 E2E aprobadas.

#### Añadido
- **Cliente web** (`client/`): React, Vite y TypeScript con React Router, cliente HTTP centralizado (`src/api/http.ts`) y Context API para sesión y rol; pantallas de login, becas (colección y detalle) y solicitudes.
- **Cambio de estado en dos pasos** (elegir y **Confirmar cambio**), botones con un solo estilo, mostrar u ocultar contraseña y mensajes de error en español.
- **Docker:** `Dockerfile` de la API (tres etapas), `client/Dockerfile` con nginx y `docker-compose.yml` con PostgreSQL, migraciones, API y cliente.
- **Integración continua:** `.github/workflows/ci.yml` con los trabajos `api`, `client` y `docker`.
- **Swagger:** servidores local y de producción (`PUBLIC_API_URL`).
- **Datos de demostración:** `scripts/seed-demo.mjs`.
- Plantillas `.env.docker.example` y `client/.env.example`.
- **Evidencias de la etapa:** carpeta `Evidencias/Evidencias Entrega 4/` con cuatro subcarpetas.

#### Cambiado
- README: secciones 3, 4, 5, 11, 12, 14, 16, 17 y 21 actualizadas; el registro de cambios y los recursos pasan a las secciones 22 y 23.

### [Etapa 3] — Autorización, calidad y documentación

#### Añadido
- **Roles y autorización:** roles `student`, `reviewer` y `admin`, decorador `@Roles()` y `RolesGuard`; regla de propiedad en solicitudes (`createdByUserId`); rutas de administración `GET /users` y `PATCH /users/:id/role`.
- **Seguridad:** CORS por entorno (`CORS_ORIGINS`), límite de solicitudes con `@nestjs/throttler` (60/min global, 5/min en login).
- **Manejo transversal:** `HttpErrorFilter` (formato uniforme de error), `RequestLoggerMiddleware`, `TimingInterceptor` (`X-Response-Time`) y `ValidationPipe` global.
- **Arquitectura:** `UpdateApplicationUseCase` con puerto `ApplicationRepository` y adaptador TypeORM.
- **`src/app.setup.ts`:** configuración transversal compartida por `main.ts` y las pruebas E2E.
- **Swagger / OpenAPI** (`src/swagger.setup.ts`): `/api/docs` y `/api/docs-json`, autenticación Bearer, DTOs y entidades con ejemplos, parámetros de consulta y respuestas de error (`@ApiErrorResponses`).
- **Pruebas E2E con Jest y Supertest** (35 casos en 5 archivos, `npm run test:e2e`) sobre la base `_test`, que se crea y se recrea con las migraciones reales en cada archivo de prueba.
- **Migración de las pruebas de Vitest a Jest** (commit `1cbd9de`): `jest.config.mjs`, `jest-e2e.config.mjs` y `tsconfig.jest.json`.
- Migración `AddRolesAndApplicationOwner`.

#### Corregido (observaciones resueltas)
- Correo duplicado de estudiantes: ahora responde `409 Conflict` (antes, error interno).
- Eliminar un estudiante o una beca con solicitudes: responde `409 Conflict`; se conserva `ON DELETE RESTRICT`.
- `PATCH /applications/:id` ya no permite cambiar `studentId` ni `scholarshipId`.
- `POST /auth/login` devuelve `accessToken` y `user` (`id`, `email`, `role`), sin contraseña ni hash.

#### Cambiado
- Los DTOs de actualización usan `PartialType`/`OmitType` de `@nestjs/swagger` (en lugar de `@nestjs/mapped-types`) para heredar la documentación.
- `main.ts` delega la configuración en `configureApp` y `setupSwagger`.
- `ThrottlerModule` admite `THROTTLE_DISABLED=true` (solo pruebas E2E).
- README actualizado con los resultados finales: 93 pruebas unitarias, 35 pruebas E2E y compilación exitosa.

### [Etapa 2] — Modelo relacional, consultas y autenticación
Relaciones, filtros, paginación, ordenamiento, migraciones, registro y login con JWT.

### [Etapa 1] — Fundamentos
CRUD de estudiantes, becas, solicitudes, documentos y seguimiento con validación y PostgreSQL.

## 23. Recursos oficiales

- [Documentación de NestJS](https://docs.nestjs.com/)
- [Repositorio de NestJS](https://github.com/nestjs/nest)
- [Documentación de TypeORM](https://typeorm.io/)
- [Documentación de PostgreSQL](https://www.postgresql.org/docs/)
- [class-validator](https://github.com/typestack/class-validator)
- [Passport.js](https://www.passportjs.org/)
- [Autenticación en NestJS](https://docs.nestjs.com/security/authentication)
- [Documentación de Joi](https://joi.dev/api/)
- [Documentación de Jest](https://jestjs.io/docs/getting-started)
- [Documentación de Supertest](https://github.com/ladjs/supertest)

---

## Autoría

Proyecto académico desarrollado para la asignatura **Desarrollo Backend Web con NestJS**.

**Universidad:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)

**Integrantes:**

- Jose Gabriel Alava Barcia
- Anthony Gabriel Guaman Lucio
- Jordan Josue Solorzano Zambrano

**Carrera:** Software, 5.º «B»

**Docente:** Ing. Joffre Edgardo Panchana Flores, Mg.

**Repositorio:** https://github.com/GabrielGL11/proyecto_asw