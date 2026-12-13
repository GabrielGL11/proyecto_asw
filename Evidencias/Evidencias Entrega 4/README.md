# Evidencias — Entrega 4 (Integración web final y despliegue)

Capturas de ejecuciones reales del **Sistema de Gestión de Becas ULEAM** correspondientes a la cuarta etapa: cliente web, contenedores, integración continua, contrato de la API y despliegue.

Las capturas no muestran contraseñas, `JWT_SECRET`, tokens activos ni cadenas de conexión.

## Organización

| Carpeta | Contenido | Requisito de la guía |
|---|---|---|
| `01_Cliente_Web/` | Flujos del cliente: login, sesión, colección, detalle, escritura según el rol y errores | 2 y 3 |
| `02_Contenedores_y_CI/` | Docker, Docker Compose, GitHub Actions y verificación desde una copia limpia | 1, 5 y 6 |
| `03_API_y_Despliegue/` | CORS, Swagger, datos de demostración y entorno publicado o demostrable | 4 y 7 |
| `04_Equipo_y_Repositorio/` | Pull Requests, commits por integrante y estructura final del repositorio | Participación verificable |

## 01_Cliente_Web

| Archivo | Qué demuestra |
|---|---|
| `01_login_error_401.png` | Login con credenciales incorrectas: error 401 con mensaje comprensible |
| `02_login_mostrar_contrasena.png` | Botón para mostrar u ocultar la contraseña |
| `03_login_correcto_estudiante.png` | Login correcto: la cabecera muestra el correo y el rol |
| `04_sesion_conservada.png` | La sesión se conserva al cerrar y reabrir la pestaña |
| `05_ruta_protegida_redirige_login.png` | Sin sesión, `/solicitudes` redirige a `/login` |
| `06_becas_coleccion.png` | Colección paginada de becas (`GET /scholarships`) |
| `07_beca_detalle.png` | Detalle de una beca (`GET /scholarships/:id`) |
| `08a_solicitud_creada.png` | Escritura permitida: banner de confirmación «Solicitud creada con estado Pendiente» (`POST /applications`) |
| `08b_solicitud_creada.png` | La solicitud nueva aparece en el listado |
| `09_error_400_gpa_negativo.png` | Error 400 con mensaje de validación en español |
| `10_cambio_estado_borrador.png` | Revisor: el nuevo estado queda pendiente hasta pulsar «Confirmar cambio» |
| `11_cambio_estado_confirmado.png` | Revisor: cambio de estado confirmado (`PATCH /applications/:id/status`) |
| `12_error_403_estudiante.png` | Estudiante: la API rechaza el cambio de estado con 403 |
| `13_error_404_beca.png` | Error 404 en el detalle de una beca inexistente |
| `14_build_cliente.png` | Compilación del cliente sin errores (`tsc` y `vite build`) |

## 02_Contenedores_y_CI

| Archivo | Qué demuestra |
|---|---|
| `01_dockerfile_multietapa.png` | Dockerfile de la API en tres etapas |
| `02_docker_compose_up.png` | Arranque con un único comando (`docker compose up --build`) |
| `03_docker_compose_ps.png` | Servicios en ejecución: base de datos saludable, migraciones terminadas, API y cliente |
| `04_migraciones_en_contenedor.png` | Registro del servicio `migrate` aplicando las migraciones |
| `05_cliente_en_docker_8080.png` | Cliente servido por nginx en el puerto 8080 con datos |
| `06_swagger_en_docker.png` | Swagger de la API ejecutada en contenedor |
| `07_env_docker_ignorado.png` | `.env.docker` excluido del repositorio; solo se versionan las plantillas |
| `08_ci_workflow_codigo.png` | Definición del flujo de GitHub Actions (jobs `api`, `client` y `docker`) |
| `09_github_actions_verde.png` | Ejecución del flujo con todos los trabajos aprobados |
| `10_ci_job_api_pruebas.png` | Detalle del trabajo `api`: compilación y pruebas aprobadas |
| `11_copia_limpia_instalacion.png` | Clon nuevo del repositorio e instalación con `npm ci` |
| `12_copia_limpia_pruebas_unitarias.png` | Pruebas unitarias desde la copia limpia |
| `13_copia_limpia_pruebas_e2e.png` | Pruebas E2E desde la copia limpia |
| `14_copia_limpia_build.png` | Compilación desde la copia limpia |

## 03_API_y_Despliegue

| Archivo | Qué demuestra |
|---|---|
| `01_swagger_servidores.png` | Swagger con los servidores local y de producción |
| `02_cors_origen_permitido.png` | Origen del cliente permitido: la API devuelve `Access-Control-Allow-Origin` |
| `03_cors_origen_no_permitido.png` | Origen no permitido: la API no devuelve la cabecera CORS |
| `04_variables_de_entorno_plantillas.png` | Plantillas de variables (`.env.example` y `.env.docker.example`) sin valores reales |
| `05_datos_demo.png` | Carga de datos de demostración con `scripts/seed-demo.mjs` |
| `06_despliegue_api.png` | API accesible en su URL de despliegue |
| `07_despliegue_swagger.png` | Swagger publicado con el servidor de producción |
| `08_despliegue_cliente.png` | Cliente publicado consumiendo la API |
| `09_despliegue_flujo_login.png` | Flujo de inicio de sesión en el entorno desplegado |
| `10_despliegue_variables_ocultas.png` | Variables configuradas en la plataforma, con los valores ocultos |
| `11_despliegue_migraciones.png` | Migraciones aplicadas en el entorno desplegado |

## 04_Equipo_y_Repositorio

| Archivo | Qué demuestra |
|---|---|
| `01_pull_requests_unidos.png` | Pull Requests de cada parte, revisados y unidos a `main` |
| `02_commits_por_integrante.png` | Participación de cada integrante en el historial |
| `03_estructura_repositorio.png` | Estructura final: `client/`, `Dockerfile`, `docker-compose.yml`, `.github/` y `scripts/` |
| `04_readme_seccion_21.png` | README con la sección 21 y las verificaciones de la etapa |

## Cómo reproducir las ejecuciones

```bash
# Con Docker
cp .env.docker.example .env.docker
docker compose --env-file .env.docker up --build

# Sin Docker
npm ci && npm run migration:run && npm run start:dev      # API
cd client && npm install && npm run dev                   # cliente

# Verificaciones
npm test && npm run test:e2e && npm run build
```

Detalle completo en la sección 21 del `README.md` principal.