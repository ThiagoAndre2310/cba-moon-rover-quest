# Inscripciones y solicitudes

El sitio usa una ruta de formulario compartida en `/inscripciones/$tipo`. La selección de actividad cambia los campos y dirige el envío a la operación PostgreSQL correspondiente.

| Actividad               | Ruta del formulario                    | Destino                          | Estado inicial                                                                                  |
| ----------------------- | -------------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| Científico por un Día   | `/inscripciones/cientifico-por-un-dia` | `POST /api/registrations`        | Inscripción `confirmed`; cada autorización se guarda por separado como `pending` o `submitted`. |
| Charlas en el colegio   | `/inscripciones/charlas-colegio`       | `POST /api/school-talk-requests` | Solicitud `received`, pendiente de revisión.                                                    |
| Charlas en el cine      | `/inscripciones/charlas-cine`          | `POST /api/registrations`        | Inscripción individual o grupal `confirmed`.                                                    |
| Feria STEM, visitante   | `/inscripciones/feria-stem`            | `POST /api/registrations`        | Inscripción individual o grupal `confirmed`.                                                    |
| Feria STEM, expositor/a | `/inscripciones/feria-stem`            | `POST /api/exhibitor-projects`   | Propuesta `received`, pendiente de revisión.                                                    |

## Convocatorias

Los formularios de Científico por un Día, cine y Feria STEM consultan el catálogo real de eventos. Solo permiten enviar cuando el servidor verifica que el evento está publicado, su fecha está confirmada, la inscripción figura abierta y la ventana de registro está vigente. El formulario vuelve a comprobar esas condiciones en el servidor durante el envío. No se crean eventos de prueba para visitantes ni se presentan convocatorias no confirmadas como abiertas.

El catálogo público y PostgreSQL comparten estas convocatorias abiertas, sin límite de cupos y con confirmación inmediata para participantes/visitantes:

- Científico por un Día: 13 de febrero de 2027, desde las 14:30.
- Feria STEM: 18 y 19 de febrero de 2027. Horario publicado: 09:00–12:00 y 14:30–18:00.

Las propuestas expositoras de la Feria STEM quedan recibidas para revisión. En el catálogo normal las charlas de cine no tienen una convocatoria confirmada; `npm run db:seed` añade una sesión ficticia `PRUEBA LOCAL` con fecha confirmada y registro abierto, únicamente para desarrollo. Las charlas en el colegio siguen siendo solicitudes institucionales.

Charlas en el colegio es una solicitud institucional, por eso puede enviarse sin que exista una sesión pública. El mensaje de éxito confirma únicamente que la solicitud se guardó; no confirma una visita ni una fecha.

## Privacidad y autorizaciones

- Se requiere consentimiento de uso de datos para gestionar cada envío.
- No se solicitan fechas de nacimiento.
- Los participantes y contactos solo se consultan en rutas administrativas autorizadas.
- La clave de idempotencia evita duplicar una inscripción o solicitud al reintentar el mismo envío.
- En Científico por un Día, cada participante tiene una autorización separada. El formulario registra el método, responsable y hora de recepción cuando se indica como recibida. La verificación requiere revisión administrativa.
- Los registros se cancelan o cambian de estado, no se eliminan desde el panel.
- El panel administrativo permite adjuntar PDF, PNG y JPEG de hasta 10 MiB a registros, autorizaciones, solicitudes escolares y proyectos STEM. La carga, listado y descarga requieren permisos de servidor; los archivos se guardan fuera de `public/`.

## Estados

- Inscripciones: `confirmed` al guardarse y `cancelled` tras una acción administrativa.
- Autorizaciones: `pending` → `submitted` → `verified` o `correction_required`. Una autorización que requiere corrección puede volver a `submitted` y revisarse otra vez.
- Solicitud escolar: `received` → `reviewing` → `accepted` o `rejected`; las aceptadas pueden pasar a `completed`. Desde estados no terminales se admite `cancelled`.
- Propuestas STEM: `received` → `reviewing` → `accepted` o `rejected`; el organizador también puede marcar `withdrawn`.

## Prueba local

1. Sigue [la guía de base de datos local](local-database.md) y deja PostgreSQL y el servidor de desarrollo activos.
2. Abre `/actividades` y selecciona una tarjeta. Las rutas de formulario también pueden abrirse directamente.
3. Ejecuta `npm run db:seed` para sincronizar las convocatorias confirmadas y crear una sesión de cine rotulada como ficticia para la demo local. Científico por un Día, cine y Feria STEM quedarán seleccionables; no publiques esa sesión de cine fuera del entorno local.
4. Ejecuta `npm run api:verify -- http://127.0.0.1:5197/cba-moon-rover-quest`. El script cubre participantes múltiples, cine individual, visitante STEM grupal, solicitudes escolares, equipos expositores, idempotencia, privacidad, permisos y cambios de estado. Borra sus filas de prueba al finalizar.
5. Inicia sesión en `/admin/login` con la cuenta creada por el bootstrap local y consulta `/admin` para ver registros reales guardados.

El panel no ofrece una interfaz para crear o publicar eventos. Por ello, la administración de convocatorias publicadas y fechas confirmadas necesita una función de gestión de eventos antes de abrir registros desde una interfaz pública.
