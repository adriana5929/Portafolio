import Link from "next/link";

export default function NotFound() {
  return <main id="contenido" className="shell project-page">
    <section className="detail-panel"><h1>Página no encontrada</h1>
      <p>El contenido solicitado no existe o todavía no está publicado.</p>
      <Link className="action action-secondary" href="/">Ir al inicio</Link>
    </section>
  </main>;
}