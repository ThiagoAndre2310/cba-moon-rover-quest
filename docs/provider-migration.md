# Estado de sustitución de servicios y migración de datos

## Estado de este checkout

La aplicación usa el backend TanStack Start existente, el driver PostgreSQL `pg`, las tablas propias definidas bajo `server/db/migrations/` y autenticación/sesiones guardadas en PostgreSQL. No hay un SDK de base de datos o autenticación externa en las dependencias runtime.

En la base local revisada hay 19 tablas, 3 eventos de desarrollo en borrador y cero usuarios, inscripciones, solicitudes escolares, proyectos expositores o metadatos de archivos. Las semillas están marcadas como prueba local; no se exportaron como datos reales.

No se encontró una copia de seguridad verificable de la base remota ni credenciales o conectividad que permitan consultar el servicio externo. Por tanto, no se importaron datos remotos y no se puede certificar equivalencia de cantidades o relaciones con ese origen. El proyecto externo permanece intacto.

## Datos que deben solicitarse antes de una migración real

1. Una exportación PostgreSQL consistente obtenida desde el panel/proceso de respaldo del proveedor, con fecha, tamaño y checksum documentados.
2. Exportación de objetos de almacenamiento si existieran, con sus claves y asociaciones a filas.
3. Descripción de las tablas/políticas vigentes y de cualquier dato añadido después de la última exportación.
4. Confirmación del conjunto de datos que debe conservarse y ventana de corte para evitar escrituras durante la importación final.

No enviar claves privadas, tokens ni contraseñas en el repositorio. La exportación debe validarse en un entorno aislado y mapearse con conteos por entidad, claves foráneas, estados y referencias de archivos antes de cualquier corte.

## Credenciales de cuentas anteriores

No importar hashes de contraseña hasta confirmar el algoritmo, parámetros, sal y formato de origen. Nunca importar contraseñas en texto plano. Si los hashes no son interoperables, las cuentas anteriores requieren un flujo de invitación o restablecimiento con tokens de un solo uso, vencimiento, entrega verificada y cambio de contraseña al primer acceso. Ese flujo de correo/restablecimiento todavía no existe en esta aplicación; hasta implementarlo, solo el administrador local se crea mediante el comando interactivo `auth:bootstrap` y no se deben dar por migradas las cuentas anteriores.

## Archivos privados

Los adjuntos se guardan con metadatos en `private_files` y contenido en el directorio privado local indicado por `PRIVATE_FILE_STORAGE_DIR` (por defecto, el directorio temporal del sistema). Esta opción es temporal y no garantiza persistencia entre reinicios ni instancias. Para producción, sustituir el adaptador local por un bucket privado compatible con S3 u otro almacenamiento de objetos privado, con cifrado en reposo, credenciales solo del servidor, retención y copias de seguridad. Mantener las rutas autenticadas, la asociación SQL, validación de firma/tamaño, claves aleatorias y descargas como adjunto; nunca habilitar acceso público o servir el bucket desde `public/`.

## Hosting

El workflow de GitHub Pages publica únicamente `dist/client`. Ese destino no ejecuta el backend, PostgreSQL ni sesiones. El build local sí genera cliente y servidor; producción requiere seleccionar un runtime compatible con Node.js y PostgreSQL. Esta tarea no despliega ni configura un proveedor de hosting.
