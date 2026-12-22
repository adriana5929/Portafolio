"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main id="contenido" className="shell project-page">
    <section className="detail-panel">
      <h1>No se pudo cargar esta página</h1>
      <p>Intenta de nuevo o vuelve al inicio.</p>
      <div className="resource-links"><button className="action action-primary" onClick={reset}>Reintentar</button>
        <Link className="action action-secondary" href="/">Ir al inicio</Link></div>
    </section>
  </main>;
}