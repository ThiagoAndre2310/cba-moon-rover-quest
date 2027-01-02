# Guía para presentar CBA NASA HERC en local

Esta guía usa PostgreSQL en Docker y una base local separada. No configura hosting ni publica el sitio. Usa únicamente información inventada para demostraciones.

## Requisitos

- Windows 10/11 con PowerShell y Docker Desktop iniciado (contenedores Linux).
- Node.js 22.12 o posterior y npm.
- Git, si todavía no tienes el proyecto descargado.
- Puertos locales 5173 y 54329 disponibles. El servidor de desarrollo se limita a localhost.

## Instalación y configuración

Desde la carpeta del proyecto:

```powershell
npm install
Copy-Item .env.example .env
```

Abre `.env` y reemplaza los dos marcadores de contraseña por el mismo secreto aleatorio local (en `POSTGRES_PASSWORD` y dentro de `DATABASE_URL`). Reemplaza también `AUTH_RATE_LIMIT_SECRET` por otro secreto aleatorio de al menos 32 caracteres. No uses contraseñas reales, no agregues prefijo `VITE_` y no compartas `.env`; Git lo ignora. Conserva `DATABASE_SSL=false` y `DB_PORT=54329` para este Docker local.

## Base de datos e inicio

```powershell
npm run db:up
npm run db:migrate
npm run db:seed
npm run db:check
npm run dev -- --host 127.0.0.1 --strictPort
```

`db:seed` sincroniza las convocatorias abiertas configuradas, conserva dos eventos de demostración en borrador y crea una sesión de cine ficticia publicada y abierta, rotulada `PRUEBA LOCAL`, para que los cuatro formularios puedan guardar durante la presentación local. No crea una cuenta administrativa. El resultado esperado de `db:check` es una conexión correcta y las tablas migradas.

Abre `http://127.0.0.1:5173/cba-moon-rover-quest/`. Salud del backend: `http://127.0.0.1:5173/cba-moon-rover-quest/api/health`.

## Acceso al panel

En otra ventana de PowerShell, crea la primera cuenta administrativa:

```powershell
npm run auth:bootstrap -- demo-admin@local.invalid
```

Escribe y confirma una contraseña de al menos 12 caracteres cuando la terminal la solicite; no se muestra en pantalla. El comando solo sirve si todavía no existe un administrador. En un entorno local ya inicializado, usa la cuenta local existente; el bootstrap no crea administradores adicionales.

Entra en `http://127.0.0.1:5173/cba-moon-rover-quest/admin/login`. El panel está en `/cba-moon-rover-quest/admin`. No hay cuentas ni contraseñas de demostración preconfiguradas en el repositorio.

## Inscripciones ficticias

No introduzcas nombres, teléfonos ni correos reales. Usa nombres inventados, `@local.invalid`, teléfonos de ficción y datos de instituciones de demostración.

| Actividad             | Ruta                                                        | Demostración local                                                                                                                                                                                           |
| --------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Científico por un Día | `/cba-moon-rover-quest/inscripciones/cientifico-por-un-dia` | Usa participantes ficticios. Para grupo, añade al menos dos. Marca la autorización pendiente o registra método y responsable ficticios. La convocatoria sembrada está abierta según sus fechas configuradas. |
| Charlas en el colegio | `/cba-moon-rover-quest/inscripciones/charlas-colegio`       | Envía una institución inventada, cantidad aproximada y período preferido. Se guarda como solicitud pendiente de revisión, no como visita confirmada.                                                         |
| Charlas en el cine    | `/cba-moon-rover-quest/inscripciones/charlas-cine`          | `db:seed` crea `PRUEBA LOCAL — Charla en el cine (solo demo local)` con fecha confirmada y registro abierto. Inscribe participantes ficticios individualmente o en grupo.                                    |
| Feria STEM            | `/cba-moon-rover-quest/inscripciones/feria-stem`            | Prueba el registro ficticio de visitante, individual o grupal; también puedes mostrar una propuesta expositora ficticia, que queda pendiente de revisión.                                                    |

Al guardar, conserva la referencia de prueba mostrada en pantalla. Las respuestas públicas no exponen datos personales. En el panel, abre las secciones de inscripciones, Científico por un Día, cine, solicitudes escolares y Feria STEM para revisar sus clases de registros. Usa búsqueda y filtros para ubicar las entradas ficticias. Los cambios de revisión y estado se guardan en PostgreSQL y quedan auditados.

## Separación entre demo y datos reales

La demostración debe usar este PostgreSQL local, cuentas `@local.invalid` y entradas inventadas. Las convocatorias ficticias se identifican con `PRUEBA LOCAL` y el panel en modo desarrollo muestra un aviso de que todos los registros de esta base deben ser ficticios. No mezcles entradas reales con las de demostración ni conectes este `.env` a una base real.

## Reiniciar y limpiar

- Para detener y volver a iniciar solo el servidor: `Ctrl+C` en su terminal y vuelve a ejecutar `npm run dev -- --host 127.0.0.1 --strictPort`.
- Para reiniciar PostgreSQL conservando registros: `docker compose restart postgres`.
- Para detener PostgreSQL conservando el volumen: `npm run db:down`; luego `npm run db:up`.
- Los comandos `npm run api:verify -- http://127.0.0.1:5173/cba-moon-rover-quest` y `npm run auth:verify -- http://127.0.0.1:5173/cba-moon-rover-quest` crean datos sintéticos identificables y los limpian al terminar. No borres filas manualmente mientras se ejecutan.
- `npm run db:seed` es repetible y sincroniza convocatorias; no limpia inscripciones ni solicitudes.
- El panel no permite borrar registros. Para conservar historial, cancela una inscripción o marca la solicitud/propuesta según corresponda.
- Solo si quieres eliminar **todo** el PostgreSQL local, confirma primero que `DATABASE_URL` apunta a localhost y que no contiene datos que quieras guardar. Luego detén el servidor y ejecuta `docker compose down -v`. Esto elimina permanentemente el volumen completo: cuentas, eventos, inscripciones, solicitudes, auditoría y metadatos. Después, vuelve a ejecutar `db:up`, `db:migrate`, `db:seed` y `auth:bootstrap`. No ejecutes este comando como limpieza rutinaria ni contra un servicio remoto.

## Verificaciones antes de presentar

Con PostgreSQL y el servidor encendidos:

```powershell
npm test
npm run db:check
npm run auth:verify -- http://127.0.0.1:5173/cba-moon-rover-quest
npm run api:verify -- http://127.0.0.1:5173/cba-moon-rover-quest
npm run build -- --clearScreen false
```

Las verificaciones de API y autenticación usan registros temporales y los limpian. Para navegación visual, tamaños móvil/escritorio y consola del navegador, abre las rutas en un navegador y revisa ambas vistas; build y pruebas HTTP no sustituyen esa comprobación.

## Límites conocidos para la presentación

- La sesión abierta de cine es ficticia y local; no debe publicarse en ningún catálogo real.
- El panel no ofrece gestión de eventos ni edición de convocatorias.
- El aviso de demo aparece en el panel mientras corre el modo desarrollo. Mantén esa instancia separada y usa datos inventados.
- El navegador no muestra mensajes técnicos del backend como parte de las respuestas públicas, pero la comprobación de consola y responsive debe hacerse visualmente en un navegador antes de presentar.
- El almacenamiento local de documentos usa el sistema de archivos fuera de `public/`; para un entorno persistente de producción deberá reemplazarse por almacenamiento privado compatible con el runtime y sus respaldos.
