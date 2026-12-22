# Guía del proyecto

## Alcance
Portafolio personal de Ingeniería de Sistemas. Mantener cambios pequeños y verificar cada fase antes de ampliar funcionalidades.

## Arquitectura
- `src/app` define rutas y layouts de App Router.
- `src/features` agrupa interfaz y lógica específica de cada funcionalidad.
- `src/components` contiene componentes visuales reutilizables.
- `src/lib` contiene lógica compartida independiente de la interfaz.
- `src/services` integra proveedores externos y persistencia.
- `src/types` define contratos compartidos.
- `src/data` contiene datos iniciales sin información sensible.
- `src/config` centraliza configuración pública.

## Convenciones
- TypeScript estricto. Evitar `any` y validar entradas externas en el servidor.
- Componentes de servidor por defecto. Usar `use client` cuando se requiera interacción.
- Nombres de componentes en PascalCase y funciones en camelCase.
- Mantener textos de interfaz en español y etiquetas accesibles.
- Respetar preferencias de movimiento reducido y navegación por teclado.
- Nunca guardar secretos en Git ni exponerlos mediante variables NEXT_PUBLIC.
- Ejecutar `npm run lint`, `npm run typecheck` y `npm run build` antes de entregar cambios.
- No realizar commits ni publicar cambios sin indicación del propietario.