# Auditoría de seguridad y privacidad

Fecha: 31 de diciembre de 2026. Alcance: backend TanStack Start, PostgreSQL, autenticación y formularios públicos, panel administrativo, adjuntos y dependencias npm. Esta revisión es una comprobación de código y pruebas locales; no es una certificación ni una prueba de penetración del entorno de producción.

## Problemas encontrados

- La lectura de una cookie con codificación porcentual inválida podía lanzar una excepción y responder 500 en lugar de tratar la sesión como inválida.
- El esquema de inicio de sesión aceptaba propiedades JSON adicionales. No concedía permisos con ellas, pero permitía enviar campos administrativos innecesarios.
- La carga multipart de archivos confiaba principalmente en `Content-Length`. Una solicitud fragmentada sin ese encabezado podía hacer que `formData()` almacenara el cuerpo completo antes de comprobar el tamaño.
- La auditoría inicial de dependencias encontró `js-yaml` alto y `semver` moderado en el árbol de producción. La primera actualización también reveló `jsdom`/`parse5` altos en las dependencias de pruebas.

## Problemas corregidos

- Las cookies malformadas ahora se rechazan como sesión inválida. El endpoint de sesión responde 401.
- El cuerpo de inicio de sesión ahora usa un esquema estricto y rechaza propiedades desconocidas, incluidos campos de rol.
- La carga de archivos lee el flujo con un límite de 11 MiB para el multipart completo antes de parsearlo y luego valida el tamaño del archivo en 10 MiB. Comprueba MIME y firma para PDF, PNG y JPEG; guarda claves aleatorias fuera de `public/`; verifica checksum; limita permisos locales; y requiere permiso sobre el registro al cargar, listar y descargar.
- Se actualizaron dependencias transitivas y `jsdom` de desarrollo. `npm audit` terminó con cero vulnerabilidades reportadas.
- Las respuestas y operaciones de formularios conservan validación Zod estricta; los estados administrativos no se aceptan desde formularios públicos.

## Controles revisados

- **Acceso:** `/admin` requiere sesión con `panel.access`. Cada endpoint de datos privados exige además `registrations.manage` o `requests.manage`. Las cuentas sin permiso no pueden iniciar sesión. No hay endpoint público para crear usuarios, asignar roles o cambiar permisos.
- **Sesiones y contraseñas:** la cookie es `HttpOnly`, `SameSite=Strict`, tiene duración de ocho horas y usa `Secure` en producción/HTTPS. PostgreSQL guarda un hash del token, no el token de sesión. Las sesiones se pueden revocar. Las contraseñas usan scrypt con salt aleatorio y comparación de tiempo constante.
- **Registros y privacidad:** no hay endpoint público para buscar o consultar inscripciones individuales. Las confirmaciones públicas devuelven referencia y estado; las listas con contactos y participantes requieren permiso de servidor. El personal autorizado ve los integrantes de registros grupales dentro del panel.
- **Formularios y operaciones:** los cuerpos públicos tienen tipos, límites y esquemas estrictos; los campos desconocidos se rechazan. Los cambios administrativos requieren origen del sitio, permiso y transición válida. Las actualizaciones importantes se registran en `admin_logs`.
- **Errores y secretos:** las respuestas API ocultan detalles internos y generan un identificador de solicitud. Las credenciales se leen desde variables de entorno del servidor; no se encontraron variables `VITE_*` de credenciales. `.env` está ignorado por Git.
- **Abuso automatizado:** las solicitudes públicas tienen un límite de 20 por hora, por ruta e IP seudonimizada con HMAC. En producción el proxy debe sobrescribir el encabezado configurado; el backend falla cerrado si no recibe IP.

## Problemas pendientes

- El limitador de inicio de sesión es por correo, no por IP, y el conteo/registro de intentos no está serializado como una única operación atómica. Conviene agregar límite por origen en el proxy o servidor y prueba de concurrencia para reducir fuerza bruta distribuida y carreras.
- El almacenamiento local de adjuntos usa el directorio temporal predeterminado y no garantiza persistencia entre reinicios o instancias. No ofrece cifrado en reposo gestionado por el proveedor. Antes de usar documentos reales en producción, migrar a un bucket privado con cifrado, retención, respaldos y credenciales de servidor. La ruta nunca debe apuntar a `public/`.
- No hay análisis antivirus ni revisión profunda de contenido. Los adjuntos se limitan a PDF/PNG/JPEG, se guardan sin ejecutar y se sirven como descarga opaca con `nosniff`; aun así, el personal debe evitar abrir archivos sospechosos. Agregar escaneo y cuarentena antes de habilitar carga de documentos reales.
- Falta definir política de retención, purga y restauración de adjuntos, junto con monitoreo y alertas de intentos de acceso.
- No se encontró una política global de CSP/HSTS en el código revisado. Definirlas con el hosting/proxy y validar la política CSP con medios, animaciones y estilos del sitio antes de activarlas.
- El repositorio también contiene `bun.lock`, pero Bun no está instalado en este entorno para regenerar ese lockfile. `npm audit` informa cero vulnerabilidades para el árbol npm/package-lock; si se usa Bun, sincronizar y auditar su lockfile antes del despliegue.
- La seguridad de producción depende de TLS, proxy confiable, límites de cuerpo en el edge, secretos robustos y controles de red del PostgreSQL. Esta revisión solo verificó el entorno local.

## Pruebas realizadas

- `npm.cmd test`: 11 pruebas en 3 archivos, todas aprobadas.
- `npm.cmd run build`: build de cliente/servidor y prerender completados.
- ESLint sobre autenticación, rutas de archivos, panel y scripts de verificación: sin errores.
- `npm.cmd audit`: cero vulnerabilidades reportadas después de actualizar dependencias.
- `npm.cmd run auth:verify`: visitante redirigido; cookie malformada rechazada; origen cruzado bloqueado; rol enviado en login rechazado; administrador y coordinador autenticados según sus permisos; cuenta sin rol y sesión revocada rechazadas.
- `npm.cmd run api:verify`: APIs administrativas anónimas rechazadas; carga, listado y descarga de PDF sintético autorizadas; MIME falsificado rechazado; listado/descarga anónimos rechazados; PII no devuelta por confirmaciones públicas; campos administrativos arbitrarios rechazados; cambios de estado auditados.

Las pruebas integradas usan datos sintéticos locales y limpian sus filas y archivos temporales. No se agregaron documentos personales al repositorio.
