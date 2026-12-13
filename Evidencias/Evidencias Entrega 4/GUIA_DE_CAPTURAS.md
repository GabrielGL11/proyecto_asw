# Guía de capturas — Entrega 4

Esta guía **no se sube al repositorio**. Dice qué capturar, cómo llegar y qué debe verse en cada una.
Los nombres de archivo coinciden con `Evidencias Entrega 4/README.md`: guarda cada captura con **exactamente** ese nombre (`.png`).

> **Estado:** la carpeta `01_Cliente_Web` (Persona 1) ya está **terminada y revisada** (15 imágenes). Las Personas 2 y 3 **no tienen que repetirla**. Pendientes: `02_Contenedores_y_CI`, `03_API_y_Despliegue` y `04_Equipo_y_Repositorio` (esta última se toma al final, con los PR ya unidos).

## Reglas para todas las capturas

- **Herramienta:** `Win + Shift + S` y guardar como PNG con el nombre exacto.
- **Navegador limpio:** usa una ventana de **Invitado** de Chrome (sin pestañas personales como YouTube) y zoom al 100 %.
- **Que se vea que es real:** deja visible la **barra de direcciones** (URL) y la **hora** de la barra de tareas, como en tus capturas anteriores.
- **Nunca mostrar:** contraseñas escritas, `JWT_SECRET`, tokens (ni en `localStorage` ni en cabeceras), cadenas de conexión ni el contenido de `.env` o `.env.docker`. Si algo aparece, recorta la imagen o tápalo.
- **Una captura = una idea.** Si no cabe todo, toma dos y agrega un sufijo (`a`, `b`).
- Antes de subir, **abre cada imagen una vez** y comprueba que no se ve ningún secreto.

## Preparación (una vez)

- [ ] API y cliente en marcha, con los datos de demostración cargados (al menos 3 becas, un estudiante y 3 solicitudes, alguna en estado «Pendiente»).
- [ ] Cuentas listas: estudiante (María), revisor (Paola) y administrador (Ana).
- [ ] Todos los Pull Requests de las Personas 2 y 3 unidos a `main` y `git pull` hecho (para las capturas de equipo y copia limpia).

---

## 01_Cliente_Web  (Persona 1 · requisitos 2 y 3) — ✅ HECHO

Ya están tomadas, revisadas y guardadas en `Evidencias/Evidencias Entrega 4/01_Cliente_Web/`. No hay que repetirlas.

- [x] `01_login_error_401.png`
- [x] `02_login_mostrar_contrasena.png`
- [x] `03_login_correcto_estudiante.png`
- [x] `04_sesion_conservada.png`
- [x] `05_ruta_protegida_redirige_login.png`
- [x] `06_becas_coleccion.png`
- [x] `07_beca_detalle.png`
- [x] `08a_solicitud_creada.png` (banner)
- [x] `08b_solicitud_creada.png` (fila nueva en el listado)
- [x] `09_error_400_gpa_negativo.png`
- [x] `10_cambio_estado_borrador.png`
- [x] `11_cambio_estado_confirmado.png`
- [x] `12_error_403_estudiante.png`
- [x] `13_error_404_beca.png`
- [x] `14_build_cliente.png`

> Las demás carpetas deben seguir el mismo criterio de revisión: nombre exacto, URL visible, sin contraseñas ni tokens.

---

## 02_Contenedores_y_CI  (Persona 2 · requisitos 1, 5 y 6)

### 01_dockerfile_multietapa.png
- **Cómo:** abre `Dockerfile` en VS Code.
- **Debe verse:** las tres etapas (`FROM … AS build`, `AS prod-deps`, `AS runtime`) y `USER node`; nombre del archivo en la pestaña.

### 02_docker_compose_up.png
- **Cómo:** `docker compose --env-file .env.docker up --build -d` (con `-d` la salida queda corta).
- **Debe verse:** el comando y las líneas finales con los contenedores `Started` / `Healthy` (db, api, web) y migrate finalizado.
- **Ocultar:** no ejecutes `docker compose config`: imprime los valores de las variables.

### 03_docker_compose_ps.png
- **Cómo:** `docker compose --env-file .env.docker ps -a`.
- **Debe verse:** `db` en `healthy`, `migrate` en `Exited (0)`, `api` y `web` en `running`, con sus puertos 5500 y 8080.

### 04_migraciones_en_contenedor.png
- **Cómo:** `docker compose --env-file .env.docker logs migrate`.
- **Debe verse:** las migraciones ejecutadas (por ejemplo `InitialSchema`, `CreateUsersTable`, `AddRolesAndApplicationOwner`).

### 05_cliente_en_docker_8080.png
- **Cómo:** http://localhost:8080/becas.
- **Debe verse:** la tabla de becas con datos; URL con el puerto 8080.

### 06_swagger_en_docker.png
- **Cómo:** http://localhost:5500/api/docs con los contenedores en marcha.
- **Debe verse:** la interfaz de Swagger cargada y la URL.

### 07_env_docker_ignorado.png
- **Cómo:** terminal en la raíz: `git check-ignore -v .env.docker` y luego `git ls-files | Select-String "env"`.
- **Debe verse:** la primera salida mostrando la regla de `.gitignore` que ignora `.env.docker`, y la segunda listando solo plantillas (`.env.example`, `.env.docker.example`, `client/.env.example`).
- **Ocultar:** no abras `.env.docker`.

### 08_ci_workflow_codigo.png
- **Cómo:** abre `.github/workflows/ci.yml` en GitHub o en VS Code.
- **Debe verse:** los tres trabajos `api`, `client` y `docker` y el servicio `postgres`. Si es largo, haz `08a` y `08b`.

### 09_github_actions_verde.png
- **Cómo:** GitHub → pestaña **Actions** → ejecución más reciente de `main`.
- **Debe verse:** los tres trabajos con marca verde y el nombre de la rama o del commit.

### 10_ci_job_api_pruebas.png
- **Cómo:** en esa ejecución abre el trabajo `api` y expande «Pruebas unitarias» y «Pruebas E2E».
- **Debe verse:** el resultado de Jest (`Tests: 93 passed` y `Tests: 35 passed`) y los pasos en verde.

### 11_copia_limpia_instalacion.png
- **Cómo:** en otra carpeta:
  ```powershell
  cd C:\Desarrollo\GitHub
  git clone https://github.com/GabrielGL11/proyecto_asw.git proyecto_asw_limpio
  cd proyecto_asw_limpio
  npm ci
  ```
- **Debe verse:** el `git clone`, la carpeta nueva y el final de `npm ci` sin errores.

### 12_copia_limpia_pruebas_unitarias.png
- **Cómo:** en esa carpeta: `npm test`.
- **Debe verse:** `Test Suites: 15 passed` y `Tests: 93 passed`.

### 13_copia_limpia_pruebas_e2e.png
- **Cómo:** crea el `.env` (`Copy-Item .env.example .env`, edita la contraseña de tu PostgreSQL) y ejecuta `npm run test:e2e`.
- **Debe verse:** `Test Suites: 5 passed` y `Tests: 35 passed`.
- **Ocultar:** no muestres el contenido del `.env`.

### 14_copia_limpia_build.png
- **Cómo:** `npm run build`.
- **Debe verse:** el comando terminando sin errores. Ayuda añadir `echo $LASTEXITCODE` mostrando `0`.

---

## 03_API_y_Despliegue  (Persona 3 · requisitos 4 y 7)

### 01_swagger_servidores.png
- **Cómo:** http://localhost:5500/api/docs.
- **Debe verse:** el selector **Servers** con «Local» y, si se configuró `PUBLIC_API_URL`, «Producción».

### 02_cors_origen_permitido.png
- **Cómo:** `curl.exe -i -H "Origin: http://localhost:5173" http://localhost:5500/`
- **Debe verse:** la línea `Access-Control-Allow-Origin: http://localhost:5173` en las cabeceras.

### 03_cors_origen_no_permitido.png
- **Cómo:** `curl.exe -i -H "Origin: http://sitio-no-permitido.com" http://localhost:5500/`
- **Debe verse:** las cabeceras **sin** `Access-Control-Allow-Origin`.

### 04_variables_de_entorno_plantillas.png
- **Cómo:** abre `.env.example` y `.env.docker.example`.
- **Debe verse:** `CORS_ORIGINS`, `PUBLIC_API_URL` (comentado) y las demás variables con valores de ejemplo.
- **Ocultar:** si abriste un `.env` real, ciérralo antes.

### 05_datos_demo.png
- **Cómo:** `node scripts/seed-demo.mjs --promote`.
- **Debe verse:** «Datos de demostración listos», los tres correos y los ids de becas y estudiante.
- **Ocultar:** **tapa la línea «Contraseña de las tres cuentas»**.

### 06_despliegue_api.png
- **Cómo:** abre la URL pública de la API.
- **Debe verse:** la respuesta de la ruta principal, la URL completa y el candado de HTTPS.

### 07_despliegue_swagger.png
- **Cómo:** `<URL de la API>/api/docs`.
- **Debe verse:** Swagger cargado, con el servidor «Producción» en la lista de servidores.

### 08_despliegue_cliente.png
- **Cómo:** abre la URL pública del cliente en `/becas`.
- **Debe verse:** la tabla de becas cargada desde la API publicada; URL y candado.

### 09_despliegue_flujo_login.png
- **Cómo:** en el cliente publicado inicia sesión y entra a Solicitudes.
- **Debe verse:** la pantalla de Solicitudes con el correo y rol en la cabecera; URL pública.

### 10_despliegue_variables_ocultas.png
- **Cómo:** panel de variables de entorno de la plataforma.
- **Debe verse:** los **nombres** de las variables (`DATABASE_*`, `JWT_SECRET`, `CORS_ORIGINS`…).
- **Ocultar:** **todos los valores** (la plataforma suele ofrecer ocultarlos; si no, tápalos).

### 11_despliegue_migraciones.png
- **Cómo:** el registro o consola de la plataforma donde se ejecutó `typeorm migration:run`.
- **Debe verse:** las migraciones aplicadas.
- **Ocultar:** cadenas de conexión.

> **Si se presenta como demostración local** (sin publicar): sustituye 06 a 09 por la API y el cliente en Docker con su URL local (o un túnel temporal), 10 por la captura `07_env_docker_ignorado` + `.env.docker.example`, y 11 por `04_migraciones_en_contenedor`. En el Word indica «demostración local con Docker Compose».

---

## 04_Equipo_y_Repositorio  (Persona 1)

### 01_pull_requests_unidos.png
- **Cómo:** GitHub → **Pull requests** → filtro `is:pr is:merged`.
- **Debe verse:** los tres PR (cliente, Docker/CI y API/despliegue) unidos, con sus autores.

### 02_commits_por_integrante.png
- **Cómo:** GitHub → **Insights → Contributors**, o terminal `git shortlog -sn --all` tras `git pull`.
- **Debe verse:** a los tres integrantes con sus commits.

### 03_estructura_repositorio.png
- **Cómo:** página principal del repositorio en `main`.
- **Debe verse:** `client/`, `src/`, `scripts/`, `.github/`, `Dockerfile`, `docker-compose.yml`, `.env.example` y `.env.docker.example` (y **sin** `.env.docker`).

### 04_readme_seccion_21.png
- **Cómo:** el README en GitHub, desplazado hasta «21.12. Verificaciones de la Etapa 4».
- **Debe verse:** las tres partes con todas las casillas marcadas.

---

## Al terminar

- [ ] 15 + 14 + 11 + 4 = **44 imágenes** con el nombre exacto de la lista (la 08 de `01_Cliente_Web` son dos: `08a` y `08b`).
- [x] `01_Cliente_Web` completa (Persona 1).
- [ ] Revisé cada imagen: no hay contraseñas, tokens, `JWT_SECRET` ni cadenas de conexión.
- [ ] Carpetas dentro de `Evidencias/Evidencias Entrega 4/` y el `README.md` de ese directorio.
- [ ] Si alguna captura no se logró, **borra su fila del README** (no debe listar archivos que no existen).
- [ ] Commit aparte:
  ```powershell
  git add "Evidencias/Evidencias Entrega 4"
  git commit -m "docs: evidencias de la entrega 4"
  git push
  ```