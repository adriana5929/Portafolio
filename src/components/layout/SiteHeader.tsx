import Link from "next/link";
import { Network } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link href="/#inicio" className="brand" aria-label="Portafolio, inicio">
          <span className="brand-mark"><Network size={22} aria-hidden="true" /></span>
          Portafolio
        </Link>
        <nav className="nav-links" aria-label="Navegación principal">
          <Link href="/#inicio">Inicio</Link>
          <Link href="/#sobre-mi">Sobre mí</Link>
          <Link href="/#formacion">Formación</Link>
          <Link href="/proyectos">Proyectos</Link>
          <Link href="/publicaciones">Publicaciones</Link>
          <Link href="/admin">Administración</Link>
          <Link href="/#contacto">Contacto</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}