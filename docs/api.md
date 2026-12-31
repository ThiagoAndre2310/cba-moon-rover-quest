# API de CBA NASA HERC

Las rutas de TanStack Start llaman operaciones de servidor que acceden al PostgreSQL local mediante `pg`. Las respuestas públicas nunca contienen datos de contacto ni de participantes. Las respuestas administrativas requieren una sesión válida y el permiso consultado por el servidor.

## Respuestas y validación

- Respuesta correcta: `{ "data": ... }`.
- Error: `{ "error": { "code", "message", "details?", "requestId" } }`.
- Las mutaciones JSON validan con Zod en el servidor, exigen el origen del sitio y rechazan propiedades desconocidas.
- Las mutaciones públicas requieren una clave UUID `idempotencyKey`. El mismo reintento devuelve la referencia guardada.
- Se limita el cuerpo HTTP a 256 KiB por seguridad técnica; no hay límite de negocio para cantidad de participantes.
- El rate limit público es de 20 envíos por hora, por ruta e IP seudonimizada con HMAC. En producción, el proxy debe sobrescribir el encabezado definido por `PUBLIC_RATE_LIMIT_IP_HEADER`.

## Rutas públicas

| Método y ruta                      | Operación                                                                                                                                                                                                                                            |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /api/events?activityType=...` | Eventos publicados, con fecha confirmada y sin PII. Tipos: `scientist_day`, `cinema_talk`, `stem_fair`, `other`. La respuesta puede incluir eventos pasados o cerrados; el formulario filtra próximas convocatorias abiertas y dentro de su período. |
| `GET /api/events/:slug`            | Detalle público de una actividad publicada con fecha confirmada.                                                                                                                                                                                     |
| `GET /api/activities?type=...`     | Consulta de actividades respaldada por `events`.                                                                                                                                                                                                     |
| `GET /api/activities/:slug`        | Detalle público de actividad.                                                                                                                                                                                                                        |
| `POST /api/registrations`          | Inscripción individual o grupal para Científico por un Día, Charlas en el cine o visitantes de Feria STEM. Confirma la inscripción al guardar; requiere evento publicado, fecha confirmada y convocatoria abierta.                                   |
| `POST /api/school-talk-requests`   | Solicitud institucional independiente. Inicia en `received` y no confirma fecha ni charla.                                                                                                                                                           |
| `POST /api/exhibitor-projects`     | Solicitud para exponer en una Feria STEM con convocatoria abierta. Inicia en `received`, pendiente de revisión.                                                                                                                                      |

`POST /api/registrations` recibe `eventSlug`, `activityType`, `idempotencyKey`, `privacyConsent: true`, `contact`, `participants[]` y opcionalmente `registrationKind`. Cada participante tiene nombre, institución/curso opcionales y, para Científico por un Día, su objeto `authorization`. La API rechaza eventos pasados, varios participantes declarados como individuales y grupos con menos de dos integrantes. La modalidad se infiere por cantidad si se omite.

`authorization.status` acepta `pending` o `submitted`. Para `submitted`, exige método y nombre de quien autorizó. `method` acepta `digital`, `email`, `signed_document`, `institutional` u `other`; `other` requiere `methodDetail`. La fecha de recepción se registra en el servidor. Ningún envío público marca una autorización como verificada.

`POST /api/school-talk-requests` recibe nombre de institución, responsable, correo, tema, y fecha o período preferido. Teléfono, cargo, cantidad aproximada, curso y detalle son opcionales. El estado comienza en `received`.

`POST /api/exhibitor-projects` recibe evento, modalidad (`individual`, `team`, `institution`), contacto y área STEM. Los equipos requieren título, descripción y al menos dos integrantes. Organización, teléfono, cargo y necesidades técnicas son opcionales. La aceptación nunca se asigna automáticamente.

Las inscripciones no tienen capacidad máxima por defecto. No se recopila fecha de nacimiento. Las confirmaciones públicas devuelven una referencia y estado, nunca PII.

## Rutas administrativas

Todas requieren cookie de sesión del servidor, protección de origen en mutaciones y el permiso indicado. El cliente no puede enviar roles ni permisos para autorizarse.

| Método y ruta                                      | Operación                                                                                                                                                                                               | Permiso                                                      |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `GET /api/admin/registrations`                     | Lista paginada; admite `activityType`, `eventSlug`, `status` y `search` (nombre, colegio/institución o correo). Devuelve datos personales solo a usuarios autorizados.                                  | `registrations.manage`                                       |
| `PATCH /api/admin/registrations/:id`               | `{ "status": "confirmed" \| "cancelled" }`; permite cancelar o reactivar una inscripción, conserva el registro y escribe auditoría.                                                                     | `registrations.manage`                                       |
| `PATCH /api/admin/authorizations/:id`              | `{ "status": "submitted" \| "verified" \| "correction_required" }`, limitado por transiciones válidas y auditado.                                                                                       | `registrations.manage`                                       |
| `GET /api/admin/school-talk-requests`              | Lista solicitudes escolares y preferencias de fechas.                                                                                                                                                   | `requests.manage`                                            |
| `PATCH /api/admin/school-talk-requests/:id`        | Cambia estado entre `received`, `reviewing`, `info_requested`, `accepted`, `rejected`, `completed` y `cancelled`; `info_requested` requiere una nota interna. Respeta transiciones y escribe auditoría. | `requests.manage`                                            |
| `GET /api/admin/exhibitor-projects`                | Lista proyectos, modalidad, equipo y necesidades.                                                                                                                                                       | `requests.manage`                                            |
| `PATCH /api/admin/exhibitor-projects/:id`          | Cambia estado entre `received`, `reviewing`, `info_requested`, `accepted`, `rejected` y `withdrawn`; `info_requested` requiere una nota interna. Respeta transiciones y escribe auditoría.              | `requests.manage`                                            |
| `GET /api/admin/stats`                             | Conteos agregados de actividades y eventos, sin información personal.                                                                                                                                   | `panel.access`                                               |
| `GET /api/admin/files?entityType=...&entityId=...` | Metadatos de adjuntos privados de un registro autorizado.                                                                                                                                               | `registrations.manage` o `requests.manage` según el registro |
| `POST /api/admin/files`                            | Recibe multipart con `entityType`, `entityId` y `file`; valida firma PDF/PNG/JPEG, tamaño máximo 10 MiB y permiso del registro.                                                                         | `registrations.manage` o `requests.manage` según el registro |
| `GET /api/admin/files/:id`                         | Descarga como adjunto con `no-store` y `nosniff`; vuelve a comprobar el permiso del registro.                                                                                                           | `registrations.manage` o `requests.manage` según el registro |

Las cuentas administrativas se crean con el bootstrap local; no hay registro público de usuarios. Las transiciones y acciones administrativas quedan en `admin_logs`. No hay rutas de borrado ni de asignación de roles desde el panel. Las solicitudes marcadas `info_requested` y su nota interna quedan guardadas para seguimiento; el panel no envía correo automáticamente.

Los documentos quedan fuera de `public/`, con nombre interno aleatorio, permisos locales restrictivos, checksum y respuesta forzada como descarga. El directorio local se configura mediante `PRIVATE_FILE_STORAGE_DIR`; si no se define, se usa una carpeta temporal del sistema.

## Verificación local

Con PostgreSQL, el esquema migrado y `npm run dev` activos:

```sh
npm run api:verify -- http://127.0.0.1:5197/cba-moon-rover-quest
npm run auth:verify -- http://127.0.0.1:5197/cba-moon-rover-quest
```

Los scripts usan filas de prueba locales, verifican acceso público y administrativo y limpian sus registros al finalizar.
