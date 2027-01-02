# CBA NASA HERC

Sitio educativo y de ingeniería sobre exploración espacial, divulgación científica y participación estudiantil. La aplicación usa React 19, TanStack Start, TypeScript, Tailwind CSS 4 y un backend Node.js/TanStack Start conectado a PostgreSQL mediante `pg`.

## Desarrollo local

Requisitos: Node.js 22.12 o posterior, npm y Docker Desktop.

```sh
npm install
Copy-Item .env.example .env
# Reemplaza los valores de desarrollo locales indicados en .env.example.
npm run db:up
npm run db:migrate
npm run auth:bootstrap -- admin@tu-dominio.com
npm run dev
```

La cuenta administrativa se crea localmente con una contraseña introducida de forma interactiva. No hay registro público de cuentas. Consulta [docs/local-database.md](docs/local-database.md) para semillas, persistencia, sesiones y verificaciones.

Para preparar una demostración, sigue [la guía local de presentación](docs/presentation-local.md). Incluye los cuatro formularios, acceso al panel, datos ficticios y limpieza segura.

## Build y comprobaciones

```sh
npm run build
npm run db:check
npm run auth:verify -- http://127.0.0.1:5197/cba-moon-rover-quest
npm run api:verify -- http://127.0.0.1:5197/cba-moon-rover-quest
```

Las rutas y permisos de API están en [docs/api.md](docs/api.md); los formularios, estados y verificación local están en [docs/registrations.md](docs/registrations.md). Las migraciones versionadas del esquema propio están en `server/db/migrations/`.

## Datos y servicios externos

El checkout no contiene una exportación verificable de la base de datos de ningún servicio externo. No se han importado datos remotos. Para migrar registros reales, primero hace falta obtener una copia de seguridad exportada desde el proveedor, revisar su integridad y preparar un mapeo hacia el esquema PostgreSQL de esta aplicación.

No hay integración activa de autenticación o almacenamiento de archivos de un proveedor externo. La autenticación y las sesiones usan PostgreSQL local. La tabla `private_files` solo contiene metadatos; no hay endpoints de carga/descarga ni almacenamiento privado implementados.

## Despliegue

El workflow existente de GitHub Pages solo publica `dist/client`; no ejecuta las funciones del servidor ni permite usar la API, las sesiones o PostgreSQL. El build genera artefactos de cliente y servidor, pero el destino de producción debe ofrecer un runtime compatible con Node.js y PostgreSQL. No se ha configurado ni desplegado un hosting de producción.
