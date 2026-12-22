import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProfile } from "@/services/profile";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { localProfile } from "@/i18n/content";
import { Entrance } from "@/components/motion/Entrance";
import type { PersonalProfile } from "@/types/profile";

export async function PortfolioHome({ profileOverride }: { profileOverride?: PersonalProfile }) {
  const locale = await getLocale();
  const t = dictionary(locale);
  const profile = localProfile(profileOverride ?? getProfile(), locale);
  const english = locale === "en";
  const modules = [
    { href: "/proyectos", title: t.projects, description: english ? "Academic and personal case studies." : "Proyectos académicos y personales." },
    { href: "/sobre-mi", title: t.about, description: english ? "Personal profile and background." : "Perfil y presentación personal." },
    { href: "/formacion", title: t.education, description: t.timeline },
    { href: "/habilidades", title: t.skills, description: english ? "Skills, interests and goals." : "Habilidades, intereses y objetivos." },
    { href: "/laboratorio", title: t.lab, description: t.labIntro },
    { href: "/publicaciones", title: t.blog, description: t.blogIntro },
    { href: "/terminal", title: t.terminal, description: t.terminalHint },
    { href: "/contacto", title: t.contact, description: t.resources },
  ];
  return <main id="contenido">
    <section className="landing-hero" aria-labelledby="hero-title">
      <div className={profile.photoPath ? "shell landing-inner has-photo" : "shell landing-inner"}>
        <Entrance><div className="landing-copy">
          <p className="code-label">{"/* "}{t.academicPortfolio}{" */"}</p>
          <h1 id="hero-title">
            <span className="hero-greeting">{english ? "Hi, I’m" : "Hola, soy"}</span>
            <span className="hero-name">{profile.name}</span>
            <span className="hero-subtitle">{t.student} {profile.degree === "Ingeniería de Sistemas" ? t.degree : profile.degree}.</span>
          </h1>
          <p className="landing-description">{profile.about}</p>
          <div className="hero-actions"><Link href="/proyectos" className="action action-primary">{english ? "View projects" : "Ver proyectos"} <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/sobre-mi" className="action action-secondary">{t.profile}</Link></div>
        </div></Entrance>
        {profile.photoPath && <div className="landing-photo"><Image unoptimized src={profile.photoPath} alt={profile.name} fill sizes="(max-width: 800px) 70vw, 360px" /></div>}
      </div>
    </section>
    <section className="shell module-section" aria-labelledby="modules-title">
      <p className="code-label">{"// "}{english ? "Explore" : "Explorar"}</p>
      <h2 id="modules-title">{english ? "Portfolio modules" : "Módulos del portafolio"}</h2>
      <div className="module-grid">{modules.map((module, index) => <Link className="module-card" href={module.href} key={module.href}>
        <span className="module-index">{String(index + 1).padStart(2, "0")} /</span>
        <h3>{module.title} <ArrowUpRight size={16} aria-hidden="true" /></h3><p>{module.description}</p>
      </Link>)}</div>
    </section>
  </main>;
}