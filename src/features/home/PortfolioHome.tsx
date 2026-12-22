import { ArrowDown, Layers3, CodeXml, Database, Workflow } from "lucide-react";
import { Entrance } from "@/components/motion/Entrance";
import { BentoCard } from "@/components/ui/BentoCard";
import { SystemDiagram } from "@/components/visuals/SystemDiagram";

const areas = [
  { icon: CodeXml, index: "01", title: "Desarrollo de software", description: "Interfaces y aplicaciones construidas con atención a la experiencia de usuario." },
  { icon: Database, index: "02", title: "Datos y sistemas", description: "Modelado de información y diseño de soluciones para organizar datos.", tone: "indigo" as const },
  { icon: Workflow, index: "03", title: "Arquitectura", description: "Análisis de componentes, procesos y decisiones de diseño de sistemas." },
];

export function PortfolioHome() {
  return (
    <main id="contenido" className="shell">
      <div id="inicio" className="hero">
        <Entrance>
          <section className="hero-copy" aria-labelledby="hero-title">
            <span className="eyebrow"><span className="status-dot" /> Ingeniería de Sistemas</span>
            <h1 id="hero-title">Diseñar software.<br /><span>Conectar sistemas.</span></h1>
            <p className="hero-description">Mi espacio académico y profesional para explorar proyectos, decisiones técnicas y aprendizajes en tecnología.</p>
            <div className="hero-actions">
              <a href="#areas" className="action action-primary">Explorar áreas <ArrowDown size={17} aria-hidden="true" /></a>
              <a href="#enfoque" className="action action-secondary">Mi enfoque</a>
            </div>
          </section>
        </Entrance>
        <SystemDiagram />
      </div>
      <section id="areas" className="section" aria-labelledby="areas-title">
        <div className="section-heading">
          <div><span className="section-kicker">01 / ÁREAS</span><h2 id="areas-title">Áreas de interés</h2></div>
          <p className="section-note">Campos de exploración académica</p>
        </div>
        <div className="bento-grid">
          {areas.map((area) => <BentoCard key={area.index} {...area} />)}
        </div>
      </section>
      <section id="enfoque" className="section" aria-labelledby="enfoque-title">
        <div className="section-heading">
          <div><span className="section-kicker">02 / ENFOQUE</span><h2 id="enfoque-title">Cómo construyo</h2></div>
        </div>
        <div className="focus-panel">
          <span className="card-icon indigo"><Layers3 size={22} aria-hidden="true" /></span>
          <p>Parto del problema, organizo la solución en componentes y documento las decisiones para facilitar su evolución.</p>
        </div>
      </section>
    </main>
  );
}