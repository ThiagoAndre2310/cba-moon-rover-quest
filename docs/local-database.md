# Base de datos local

El backend local usa PostgreSQL en Docker y el driver `pg` desde código de servidor. La aplicación no consulta una base administrada externa.

## Requisitos

- Node.js 20.6 o posterior.
- Docker Desktop iniciado y con el motor Linux disponible.
- Dependencias del proyecto instaladas con `npm install`.

## Primera ejecución

1. Copia `.env.example` como `.env` y reemplaza `POSTGRES_PASSWORD` y la contraseña de `DATABASE_URL` por el mismo valor aleatorio. `.env` está ignorado por Git.
2. Inicia PostgreSQL: `npm run db:up`.
3. Crea el esquema: `npm run db:migrate`.
4. Carga ejemplos locales y sincroniza las convocatorias confirmadas de Científico por un Día y Feria STEM: `npm run db:seed`.
5. Verifica conexión y tablas: `npm run db:check`.
6. Crea la cuenta administradora inicial: `npm run auth:bootstrap -- admin@tu-dominio.com`. Ingresa una contraseña de al menos 12 caracteres cuando la terminal la solicite; la entrada no se muestra. El bootstrap solo funciona si todavía no hay administrador.
7. Inicia TanStack Start: `npm run dev`.
8. Comprueba la conexión del backend en `http://localhost:5173/cba-moon-rover-quest/api/health` (usa el puerto que muestre Vite si está ocupado) y el acceso en `/cba-moon-rover-quest/admin/login`.

Las semillas crean un colegio, dos eventos `PRUEBA LOCAL` en borrador y una charla en el cine ficticia, publicada y abierta solo para probar el formulario local. También sincronizan las convocatorias confirmadas de Científico por un Día (13 de febrero de 2027) y Feria STEM (18 y 19 de febrero de 2027), abiertas sin límite de cupos. No se crea una cuenta administrativa ni se inventan credenciales. No uses esta semilla en un entorno público.

## Persistencia y reinicio

PostgreSQL guarda sus datos en el volumen Docker `cba_herc_postgres_data`. Para verificar persistencia, ejecuta `npm run db:seed`, luego `docker compose restart postgres` y finalmente `npm run db:check`. El contador de eventos locales debe seguir presente. `npm run db:down` detiene el contenedor, pero conserva el volumen.

No ejecutes `docker compose down -v` si quieres conservar datos: `-v` elimina el volumen de desarrollo.

## Migraciones

Las migraciones SQL versionadas viven en `server/db/migrations/`. `npm run db:migrate` las aplica en orden y guarda nombre y checksum en `schema_migrations`; si una migración ya aplicada cambia, el runner falla para proteger la reproducibilidad. Los scripts locales rechazan conexiones que no sean `localhost`, `127.0.0.1` o `::1` y requieren `NODE_ENV=development`.

Este esquema pertenece a la aplicación local y se aplica únicamente a la base configurada por `DATABASE_URL` en el entorno de desarrollo.

## Producción

El archivo `.env.example` describe solo desarrollo. En producción se configurará `DATABASE_URL` y `DATABASE_SSL=true` desde el gestor de secretos del runtime elegido. No uses `VITE_DATABASE_URL` ni otra variable `VITE_*` para credenciales. Los comandos locales de migración no sirven para una base remota; el procedimiento de migración de producción se definirá después de elegir hosting y revisar TLS, respaldos, pooling y despliegue del servidor.

## Autenticación administrativa

El inicio de sesión está en `/admin/login`; el panel está protegido por una sesión del servidor. El cierre de sesión revoca la sesión en PostgreSQL. Las contraseñas se almacenan con `scrypt` y sal aleatoria; la cookie guarda un token aleatorio y la base solo almacena su SHA-256. El navegador no puede enviar roles para obtener permisos. La cuenta administradora inicial solo se crea con el bootstrap local; no existe registro público de cuentas.

El restablecimiento de contraseña no está habilitado porque aún no existe un servicio de correo verificado para enviar tokens de un solo uso. No se ofrece un flujo inseguro de recuperación manual.

Para ejecutar la verificación de autenticación de extremo a extremo, deja `npm run dev -- --port 5197 --strictPort` activo y, en otra terminal, ejecuta `npm run auth:verify -- http://127.0.0.1:5197/cba-moon-rover-quest`. El verificador crea cuentas temporales con contraseñas aleatorias, comprueba rechazo cross-origin, login, permisos, acceso anónimo y logout, y elimina sus cuentas al finalizar.
