import Link from "next/link";
import { ArrowDown, BookOpen, Download, GitBranch, GraduationCap, Mail, ExternalLink, UserRound } from "lucide-react";
import Image from "next/image";
import { Entrance } from "@/components/motion/Entrance";
import { SystemDiagram } from "@/components/visuals/SystemDiagram";
import { ProfileSection } from "@/components/profile/ProfileSection";
import { AcademicList } from "@/components/profile/AcademicList";
import { getProfile } from "@/services/profile";
import type { PersonalProfile } from "@/types/profile";

export function PortfolioHome({ profileOverride }: { profileOverride?: PersonalProfile }) {
  const profile = profileOverride ?? getProfile();
  return (
    <main id="contenido" className="shell">
      <div id="inicio" className="hero profile-hero">
        <Entrance>
          <section className="hero-copy" aria-labelledby="hero-title">
            <span className="eyebrow"><span className="status-dot" /> Portafolio académico</span>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="profile-degree"><GraduationCap size={20} aria-hidden="true" /> Estudiante de {profile.degree}</p>
            <p className="hero-description">{profile.university}{!profile.universityConfirmed && " · Por confirmar"}</p>
            <div className="hero-actions">
              <Link href="/proyectos" className="action action-primary">Explorar proyectos <ArrowDown size={17} aria-hidden="true" /></Link>
              <a href="#sobre-mi" className="action action-secondary">Conocer mi perfil</a>
              {profile.links.resumePath && <a href={profile.links.resumePath} download className="action action-secondary"><Download size={17} aria-hidden="true" /> Hoja de vida</a>}
            </div>
          </section>
        </Entrance>
        {profile.photoPath ? (
          <div className="profile-photo"><Image unoptimized src={profile.photoPath} alt={`Fotografía de ${profile.name}`} fill sizes="(max-width: 800px) 90vw, 40vw" /></div>
        ) : <SystemDiagram />}
      </div>

      <ProfileSection id="sobre-mi" index="01" title="Sobre mí">
        <div className="focus-panel"><span className="card-icon"><UserRound size={22} aria-hidden="true" /></span><p>{profile.about}</p></div>
      </ProfileSection>

      <ProfileSection id="formacion" index="02" title="Formación académica">
        <AcademicList entries={profile.education} universityConfirmed={profile.universityConfirmed} />
      </ProfileSection>

      <ProfileSection id="trayectoria" index="03" title="Línea de tiempo académica">
        <AcademicList entries={profile.timeline} universityConfirmed={profile.universityConfirmed} timeline />
      </ProfileSection>

      <ProfileSection id="habilidades" index="04" title="Habilidades técnicas">
        <ProfileItems items={profile.skills} empty="Habilidades por completar." />
      </ProfileSection>
      <ProfileSection id="intereses" index="05" title="Intereses profesionales">
        <ProfileItems items={profile.interests} empty="Intereses por completar." />
      </ProfileSection>
      <ProfileSection id="objetivos" index="06" title="Objetivos profesionales">
        <ProfileItems items={profile.goals} empty="Objetivos por completar." />
      </ProfileSection>

      <ProfileSection id="contacto" index="07" title="Contacto y recursos">
        <div className="resource-links">
          {profile.links.github && <a className="action action-secondary" href={profile.links.github} target="_blank" rel="noopener noreferrer"><GitBranch size={18} aria-hidden="true" /> GitHub</a>}
          {profile.links.linkedin && <a className="action action-secondary" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} aria-hidden="true" /> LinkedIn</a>}
          {profile.links.email && <a className="action action-secondary" href={`mailto:${profile.links.email}`}><Mail size={18} aria-hidden="true" /> Correo</a>}
          {profile.links.resumePath && <a className="action action-secondary" href={profile.links.resumePath} download><Download size={18} aria-hidden="true" /> Descargar hoja de vida</a>}
        </div>
        {(!profile.links.linkedin || !profile.links.email || !profile.links.resumePath) && (
          <p className="profile-muted"><BookOpen size={16} aria-hidden="true" /> Recursos pendientes de configurar.</p>
        )}
      </ProfileSection>
    </main>
  );
}

function ProfileItems({ items, empty }: { items: string[]; empty: string }) {
  return items.length ? (
    <ul className="profile-tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
  ) : <p className="profile-muted">{empty}</p>;
}