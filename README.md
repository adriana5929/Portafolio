# Portafolio de Ingeniería de Sistemas

Portafolio con Next.js, React, TypeScript y Tailwind. Incluye proyectos, publicaciones, perfil académico y un panel privado.

## Requisitos

- Node.js 22.13 o superior con `node:sqlite` y npm.
- Un disco local persistente con permisos de escritura.

## Inicio local

1. Ejecuta `npm ci`.
2. Copia `.env.example` a `.env.local` si necesitas configurar rutas u origen. En PowerShell puedes usar `Copy-Item .env.example .env.local`.
3. Ejecuta `npm run setup:admin` en una terminal interactiva. Elige una contraseña de al menos 14 caracteres. El comando guarda únicamente su hash en `.env.local`.
4. Ejecuta `npm run dev`.
5. Abre http://localhost:3000 y entra al enlace Administración.

Reinicia el servidor después de cambiar las variables. Si usas otro puerto, ajusta `PORTFOLIO_ORIGIN` al origen exacto del navegador. Sin contraseña configurada el acceso permanece deshabilitado.

## Uso del panel

- Selecciona Perfil y formación, Proyectos o Publicaciones.
- Guarda un borrador para conservar cambios privados.
- Abre la vista previa del borrador guardado desde una sesión autenticada.
- Publicar cambios actualiza la versión visible al público.
- Eliminar un proyecto o publicación elimina también su versión pública.
- Carga imágenes PNG, JPEG o WebP, documentos PDF y videos MP4 de hasta 8 MB. Completa el texto alternativo de las imágenes y los subtítulos de los videos cuando corresponda.

Los datos iniciales se copian desde `src/data` al crear la base por primera vez. Después se editan desde el panel.

## Persistencia y despliegue

SQLite almacena contenido, archivos y sesiones en `PORTFOLIO_DB_PATH`. Por defecto se usa la carpeta de datos local del sistema, fuera de OneDrive. En Windows es `%LOCALAPPDATA%/PortafolioIngenieriaSistemas/portfolio.sqlite`. Los borradores y las versiones publicadas se guardan por separado. Las consultas usan parámetros y SQLite opera en modo WAL.

Esta solución simplifica el desarrollo y es adecuada para un despliegue Node.js de una sola instancia con volumen persistente. En producción configura una ruta absoluta en ese volumen, permisos restringidos, copias de seguridad y `PORTFOLIO_ORIGIN` con la URL HTTPS pública. Configura `ADMIN_PASSWORD_HASH` como secreto del servidor. Nunca uses prefijos `NEXT_PUBLIC_` para secretos.

No alojes la base activa en una carpeta sincronizada por OneDrive ni en un sistema de archivos de red. Para respaldarla, detén la aplicación y copia la base junto con sus archivos WAL/SHM si existen, o usa la función de respaldo en línea de SQLite. Protege los respaldos porque contienen datos privados.

Los despliegues serverless con disco efímero y las réplicas múltiples requieren migrar la persistencia a PostgreSQL y los archivos a almacenamiento de objetos. La capa `src/server/database.ts` concentra el acceso para facilitar esa migración. Para producción pública considera añadir análisis antimalware de archivos y monitorización de intentos de acceso.

## Seguridad

La sesión usa un token aleatorio, almacenado mediante hash en SQLite, con cookie HttpOnly, SameSite Strict y Secure en HTTPS. Las operaciones privadas comprueban sesión y origen en el servidor. La contraseña se deriva con scrypt y sal aleatoria. El acceso tiene límite global de intentos. Cambiar el hash invalida las sesiones existentes. Los archivos se limitan por tamaño y se comprueban por firma y tipo declarado. Las comprobaciones de firma no sustituyen un análisis antimalware.

## Verificación

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run test:admin` después de compilar

La prueba de integración usa una base temporal y credenciales aleatorias. Comprueba autenticación, autorización, origen, archivos, borradores, publicación, perfil, reinicio y cierre de sesión.

Si OneDrive bloquea `.next`, se puede definir `PORTFOLIO_BUILD_DIR` con otro directorio de compilación dentro del proyecto y usar la misma variable al iniciar la compilación. Evita ejecutar dos servidores sobre el mismo directorio de compilación.
## Funcionalidades públicas

- La terminal acepta help, about, projects, skills, contact y clear. Solo consulta contenido del portafolio y no ejecuta comandos del sistema.
- El laboratorio se administra desde su pestaña en el panel. La bitácora utiliza la sección Publicaciones.
- El selector cambia entre español e inglés y conserva la preferencia en una cookie. Las traducciones editables se configuran en el panel. Cuando faltan, se muestra el contenido original.
- La línea de tiempo utiliza la formación publicada en el perfil.
- En proyectos puedes definir nodos y conexiones para un diagrama. Escribe conexiones como 1 -> 2 usando el número de cada nodo. Los pasos del algoritmo se muestran cuando se han añadido.
- La verificación de GitHub consulta repositorios públicos mediante su API. El panel permite verificar una URL de repositorio y guarda los datos confirmados con su fecha. Si GitHub no responde, el enlace sigue disponible. Las solicitudes públicas están sujetas a los límites de GitHub.

Para probar la integración real de GitHub después de compilar, define TEST_GITHUB_URL con una URL pública válida antes de ejecutar npm run test:admin.