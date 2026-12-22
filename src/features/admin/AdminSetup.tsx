export function AdminSetup() {
  return <section className="admin-login detail-panel setup-guide">
    <h1>Configurar acceso administrativo</h1>
    <p>Primero crea tu contraseña desde la terminal del proyecto.</p>
    <ol>
      <li>Detén el servidor con Ctrl + C.</li>
      <li>Ejecuta este comando en PowerShell.<pre><code>npm run setup:admin</code></pre></li>
      <li>Escribe una contraseña de al menos 14 caracteres y confírmala. No se mostrará mientras escribes.</li>
      <li>Inicia nuevamente el servidor.<pre><code>npm run dev</code></pre></li>
      <li>Vuelve a esta página e inicia sesión.</li>
    </ol>
    <p>La configuración guarda el hash en .env.local. Mantén tu contraseña en privado.</p>
  </section>;
}