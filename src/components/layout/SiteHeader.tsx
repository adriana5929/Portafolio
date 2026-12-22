import { Network } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a href="#inicio" className="brand" aria-label="Portafolio, inicio">
          <span className="brand-mark"><Network size={22} aria-hidden="true" /></span>
          Portafolio
        </a>
        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#areas">Áreas</a>
          <a href="#enfoque">Enfoque</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}