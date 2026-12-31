# Panel administrativo

El panel está en /admin y requiere una sesión válida del servidor con el permiso panel.access. La sesión y los permisos se consultan en PostgreSQL; el navegador no puede asignarse roles. Todas las APIs administrativas verifican sesión y permiso en cada solicitud. Las respuestas llevan Cache-Control: no-store, las mutaciones verifican el origen y las operaciones importantes se guardan en admin_logs.

## Acceso por rol

| Rol               | Resumen y eventos     | Inscripciones, Científico por un Día y cine | Charlas en colegios y Feria STEM | Usuarios y roles                                                     |
| ----------------- | --------------------- | ------------------------------------------- | -------------------------------- | -------------------------------------------------------------------- |
| administrator     | Sí (panel.access)     | Sí (registrations.manage)                   | Sí (requests.manage)             | No hay interfaz ni API de administración de usuarios en este panel.  |
| coordinator       | Sí (panel.access)     | Sí (registrations.manage)                   | Sí (requests.manage)             | No tiene users.manage; no puede asignar permisos desde el panel.     |
| Rol personalizado | Requiere panel.access | Requiere registrations.manage               | Requiere requests.manage         | Solo una API futura con users.manage podría conceder esta capacidad. |

Los roles iniciales se definen en server/db/migrations/0002_auth_security.sql. El bootstrap solo crea la primera cuenta administradora y no expone registro público de cuentas.

## Funciones

- El resumen agrega conteos reales de PostgreSQL. «Eventos activos» cuenta eventos publicados y confirmados cuya fecha de inicio aún no pasó o cuya fecha de fin todavía no pasó. «Solicitudes aprobadas» suma solicitudes escolares y propuestas de Feria STEM aceptadas.
- Inscripciones permite filtrar por actividad y estado, buscar por contacto, participante, institución o correo, revisar datos individuales/grupales, ver la fecha, paginar y cancelar o reactivar registros. Cada cambio de estado queda en `admin_logs`.
- Científico por un Día muestra estado, tutor, método y detalle de autorización. Una autorización pendiente puede marcarse recibida; una recibida puede verificarse o marcarse para corrección.
- Charlas en colegios muestra institución, contacto, estudiantes aproximados, nivel, tema y fechas preferidas.
- Charlas en el cine permite filtrar por sesión y distinguir registros individuales y grupales.
- Feria STEM muestra tipo de participación, institución, propuesta, integrantes y necesidades técnicas.
- Las solicitudes escolares y de Feria STEM pueden pasar a info_requested, con una nota interna obligatoria. El estado y la nota se guardan y auditan. No hay un proveedor de correo configurado, por lo que el panel no envía automáticamente esa solicitud a la persona; el equipo usa el correo visible en el registro para contactarla.
- El personal autorizado puede adjuntar PDF, PNG y JPEG de hasta 10 MiB a inscripciones, autorizaciones, solicitudes escolares y proyectos STEM. El servidor verifica el tipo por firma y el permiso de la entidad en carga, listado y descarga.
- No existe borrado desde el panel. Los registros se conservan y las cancelaciones/cambios de estado se auditan.

## Permisos por función

| Función                                                              | Permiso del servidor                          | Roles iniciales            |
| -------------------------------------------------------------------- | --------------------------------------------- | -------------------------- |
| Abrir el resumen y consultar sus cifras agregadas                    | `panel.access`                                | administrator, coordinator |
| Consultar, filtrar, abrir detalles y cambiar estado de inscripciones | `registrations.manage`                        | administrator, coordinator |
| Consultar y revisar autorizaciones de Científico por un Día          | `registrations.manage`                        | administrator, coordinator |
| Consultar y actualizar registros de Charlas en el cine               | `registrations.manage`                        | administrator, coordinator |
| Consultar y revisar solicitudes de charlas escolares                 | `requests.manage`                             | administrator, coordinator |
| Consultar y revisar propuestas de Feria STEM                         | `requests.manage`                             | administrator, coordinator |
| Administrar usuarios o asignar roles                                 | No hay una interfaz ni endpoint en este panel | Ninguno desde el panel     |

Cada endpoint vuelve a comprobar la sesión y el permiso en PostgreSQL. El navegador no puede otorgarse permisos. Las cuentas sin `panel.access` no pueden iniciar sesión en el panel y las APIs que entregan PII exigen el permiso de la sección.

## Migración y verificación

La migración 0005_admin_review_workflow.sql añade el estado y la nota de revisión a las dos tablas de solicitudes. Debe aplicarse con el flujo de migraciones del backend PostgreSQL del proyecto (npm run db:migrate en el entorno local).

La API de lista administrativa admite páginas de hasta 100 filas. La interfaz muestra 25 por página y consulta la base de datos al cambiar filtros, páginas o estado.

La verificación de API cubre las consultas de las cuatro secciones, filtros de Científico por un Día y Charlas en el cine, cambios de estado, revisión de autorizaciones y permisos de administrator/coordinator. Los scripts locales limpian sus filas temporales.
