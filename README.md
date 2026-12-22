# Portafolio de Ingeniería de Sistemas

Portafolio académico de Adriana Milena Noscue Dagua. Presenta el perfil, la formación, proyectos, una bitácora y un laboratorio. El panel privado permite editar contenido, guardar borradores y publicar versiones.

## Tecnologías

- Next.js 16 con App Router, React 19 y TypeScript.
- Tailwind CSS, Framer Motion y Lucide React.
- SQLite mediante `node:sqlite`, Zod y Sharp.
- ESLint para análisis estático.

## Arquitectura

Las rutas y los endpoints viven en `src/app`. Los componentes de servidor leen contenido publicado mediante `src/services`. El panel utiliza componentes de cliente y API autenticadas. `src/server` concentra persistencia, sesiones, validación y procesamiento de archivos. Los borradores y las versiones públicas se guardan por separado en SQLite.

## Estructura

```text
src/
  app/          Rutas públicas, administración y API
  components/   Componentes visuales compartidos
  features/     Módulos de inicio, proyectos, terminal y panel
  services/     Lectura de contenido publicado
  server/       Base de datos, seguridad y validación
  types/        Contratos TypeScript
  data/         Datos iniciales para una base nueva
  i18n/         Textos y traducciones
  config/       Configuración pública
scripts/        Configuración del administrador y pruebas
```

## Instalación en Windows

Instala Node.js 22.13 o superior con npm. En PowerShell, abre la carpeta del proyecto y ejecuta

```powershell
npm ci
Copy-Item .env.example .env.local
npm run setup:admin
npm run dev
```

El asistente de configuración solicita una contraseña de al menos 14 caracteres y guarda su hash en `.env.local`. Abre http://localhost:3000. Reinicia el servidor si cambias las variables.

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública absoluta para enlaces canónicos y sitemap. |
| `PORTFOLIO_ORIGIN` | Origen exacto permitido para operaciones administrativas, incluido el puerto. |
| `PORTFOLIO_DB_PATH` | Ruta absoluta opcional a una base SQLite en disco persistente. |
| `ADMIN_PASSWORD_HASH` | Hash generado por `npm run setup:admin`. Mantener secreto. |
| `PORTFOLIO_BUILD_DIR` | Directorio de compilación opcional. Usar el mismo al compilar e iniciar. |

La base predeterminada se guarda en el directorio de datos local del sistema. En Windows se ubica bajo `%LOCALAPPDATA%/PortafolioIngenieriaSistemas`. Evita guardar la base activa en OneDrive. No compartas `.env.local` ni respaldos.

## Uso y administración

Abre /admin e inicia sesión con la contraseña configurada. Selecciona perfil, proyectos, bitácora o laboratorio. Crea o edita un registro, guarda el borrador y abre su vista previa. Publicar actualiza la versión pública. Eliminar un registro elimina también su versión pública.

Las imágenes cargadas se convierten a WebP con un máximo de 1920 píxeles por lado. Se admiten archivos de hasta 8 MB. Añade texto alternativo a las imágenes. Los documentos PDF y videos MP4 se conservan en la base. Los diagramas de proyecto usan nodos numerados y conexiones como `1 -> 2`.

La terminal pública admite help, about, projects, skills, contact y clear. El selector de idioma conserva la preferencia en una cookie. Las traducciones de contenido se editan en el panel y, si faltan, se muestra el texto original. Los datos técnicos y enlaces deben completarse con información verificada. La verificación de GitHub consulta su API pública.

## Verificación

```powershell
npm run lint
npm run typecheck
npm run build
npm run test:admin
```

Las pruebas de administración usan una base temporal, una contraseña aleatoria y un servidor local aislado. Comprueban acceso, validaciones, borradores, publicación, archivos y persistencia tras reiniciar.

## Despliegue en Vercel

La versión actual requiere un disco persistente y utiliza SQLite. Las funciones de Vercel tienen un sistema de archivos de solo lectura con espacio temporal por instancia. Por ello, el panel actual necesita una migración de persistencia antes de desplegarse allí.

1. Migra la capa `src/server/database.ts` a una base PostgreSQL administrada, incluidas sesiones, límites de acceso y archivos. Adapta las consultas y sus consumidores a operaciones asíncronas. Para archivos grandes considera almacenamiento de objetos.
2. Configura la conexión y los secretos en las variables del proyecto de Vercel. Usa la URL HTTPS definitiva para `NEXT_PUBLIC_SITE_URL` y `PORTFOLIO_ORIGIN`.
3. Configura el proyecto como Next.js, selecciona una versión de Node compatible y ejecuta la compilación.
4. Tras migrar y con autorización para desplegar, verifica inicio de sesión, carga de archivos y persistencia entre instancias.

Consulta la [documentación de funciones de Vercel](https://vercel.com/docs/functions/runtimes) y la [guía de almacenamiento](https://vercel.com/docs/storage). Para ejecutar el código actual en producción, utiliza un servidor Node.js de una sola instancia con volumen persistente, HTTPS y copias de seguridad protegidas.

## Seguridad y mantenimiento

Las sesiones usan cookies HttpOnly y SameSite Strict, con Secure en HTTPS. El servidor valida el origen de las escrituras, limita intentos de acceso y valida datos y archivos. Las contraseñas se derivan con scrypt. Mantén Node.js y las dependencias actualizados. Revisa periódicamente los respaldos y considera análisis antimalware para archivos públicos.
## Navegación por módulos

La portada enlaza a las páginas de proyectos, perfil, formación, habilidades, laboratorio, bitácora, terminal y contacto. La navegación mantiene acceso al panel administrativo y a los controles de idioma y tema.

La página de contacto muestra los enlaces publicados en el perfil. El formulario guarda los mensajes en la bandeja privada del panel, disponible en Mensajes de contacto. El visitante recibe una confirmación al guardarse. Los mensajes incluyen nombre y correo para responder y pueden eliminarse desde la bandeja.