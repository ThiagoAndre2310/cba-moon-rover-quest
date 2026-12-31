# Reglas del proyecto

- El backend independiente es propietario del esquema PostgreSQL. Las migraciones SQL versionadas viven en `server/db/migrations/`. No crear carpetas paralelas de migraciones ni aplicar estas migraciones a otro servicio administrado.
- No editar archivos generados a mano. `src/routeTree.gen.ts` se actualiza mediante TanStack Router durante el build.
- Las secciones de página viven en `src/components/site/`, una por archivo, y se componen en `src/routes/`; el encabezado, pie y `<main>` viven en `__root.tsx`.
- Las listas de integrantes, mentores, socios, eventos y recursos son arreglos tipados en `src/components/site/data.ts`. Las listas vacías muestran un estado «por anunciar»; no inventar entradas.
- Colores, gradientes, fuentes y utilidades de movimiento son tokens/clases en `src/styles.css`; no añadir valores hexadecimales en componentes.
- El movimiento usa el componente `Reveal`, el hook `useParallax` y CSS, con respeto por movimiento reducido.
- El texto compartido de navegación y correo de contacto vive en `src/components/site/content.ts`.
- Los secretos solo se leen en el servidor desde variables de entorno. Nunca usar prefijo `VITE_` para credenciales.
