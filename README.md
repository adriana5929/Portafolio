# Portafolio de Ingeniería de Sistemas

Base modular de un portafolio personal con Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion y Lucide React.

## Requisitos
Node.js 20.9 o superior y npm. Se recomienda una versión LTS compatible.

## Inicio local
1. Ejecutar `npm ci`.
2. Copiar `.env.example` a `.env.local` si se necesita configurar la URL pública.
3. Ejecutar `npm run dev` y abrir http://localhost:3000.

## Verificación
- `npm run lint` revisa ESLint.
- `npm run typecheck` comprueba TypeScript.
- `npm run build` genera la compilación de producción.
- `npm run start` sirve la compilación de producción.

## Estructura
- `src/app` — rutas y estilos globales.
- `src/features` — funcionalidades organizadas por dominio.
- `src/components` — componentes reutilizables.
- `src/lib` — lógica compartida.
- `src/services` — integraciones y persistencia.
- `src/types` — contratos de datos.
- `src/data` — datos iniciales.
- `src/config` — configuración pública.

## Estado
La portada sirve como base inicial. El catálogo, la administración, la autenticación y la persistencia se incorporarán en fases posteriores.

## Git
El repositorio se inicializa localmente. Los commits y la publicación quedan a cargo del propietario.