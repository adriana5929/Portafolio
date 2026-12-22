import Link from "next/link";
import { Suspense } from "react";
import { PortfolioRepository } from "@/components/projects/PortfolioRepository";
import { ArrowDown, BookOpen, Download, GitBranch, GraduationCap, Mail, ExternalLink, UserRound } from "lucide-react";
import Image from "next/image";
import { Entrance } from "@/components/motion/Entrance";
import { SystemDiagram } from "@/components/visuals/SystemDiagram";
import { ProfileSection } from "@/components/profile/ProfileSection";
import { AcademicList } from "@/components/profile/AcademicList";
import { getProfile } from "@/services/profile";
import { getProjects } from "@/services/projects";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { localProfile, localProject } from "@/i18n/content";
import { PortfolioTerminal } from "@/features/terminal/PortfolioTerminal";
import type { PersonalProfile } from "@/types/profile";

export async function PortfolioHome({ profileOverride }: { profileOverride?: PersonalProfile }) {
  const locale = await getLocale();
  const t = dictionary(locale);
  const profile = localProfile(profileOverride ?? getProfile(), locale);
  const projects = getProjects().map((project) => localProject(project, locale));
  const contact = [
    ...(profile.links.github ? [{ label: "GitHub", href: profile.links.github }] : []),
    ...(profile.links.linkedin ? [{ label: "LinkedIn", href: profile.links.linkedin }] : []),
    ...(profile.links.email ? [{ label: profile.links.email, href: `mailto:${profile.links.email}` }] : []),
  ];
  return (
    <main id="contenido" className="shell">
      <div id="inicio" className="hero profile-hero">
        <Entrance><section className="hero-copy" aria-labelledby="hero-title">
          <span className="eyebrow"><span className="status-dot" /> {t.academicPortfolio}</span>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="profile-degree"><GraduationCap size={20} aria-hidden="true" /> {t.student} {profile.degree === "Ingeniería de Sistemas" ? t.degree : profile.degree}</p>
          <p className="hero-description">{profile.university}{!profile.universityConfirmed && ` · ${t.confirm}`}</p>
          <div className="hero-actions">
            <Link href="/proyectos" className="action action-primary">{t.explore} <ArrowDown size={17} aria-hidden="true" /></Link>
            <a href="#sobre-mi" className="action action-secondary">{t.profile}</a>
            {profile.links.resumePath && <a href={profile.links.resumePath} download className="action action-secondary"><Download size={17} aria-hidden="true" /> {t.resume}</a>}
          </div>
        </section></Entrance>
        {profile.photoPath ? <div className="profile-photo"><Image unoptimized src={profile.photoPath} alt={profile.name} fill sizes="(max-width: 800px) 90vw, 40vw" /></div> : <SystemDiagram locale={locale} />}
      </div>
      <ProfileSection locale={locale} id="sobre-mi" index="01" title={t.about}>
        <div className="focus-panel"><span className="card-icon"><UserRound size={22} aria-hidden="true" /></span><p>{profile.about}</p></div>
      </ProfileSection>
      <ProfileSection locale={locale} id="formacion" index="02" title={t.education}>
        <AcademicList entries={profile.education} universityConfirmed={profile.universityConfirmed} locale={locale} />
      </ProfileSection>
      <ProfileSection locale={locale} id="trayectoria" index="03" title={t.timeline}>
        <AcademicList entries={profile.timeline} universityConfirmed={profile.universityConfirmed} timeline locale={locale} />
      </ProfileSection>
      <ProfileSection locale={locale} id="habilidades" index="04" title={t.skills}><ProfileItems items={profile.skills} empty={t.pendingSkills} /></ProfileSection>
      <ProfileSection locale={locale} id="intereses" index="05" title={t.interests}><ProfileItems items={profile.interests} empty={t.pendingInterests} /></ProfileSection>
      <ProfileSection locale={locale} id="objetivos" index="06" title={t.goals}><ProfileItems items={profile.goals} empty={t.pendingGoals} /></ProfileSection>
      <ProfileSection locale={locale} id="contacto" index="07" title={t.resources}>
        <div className="resource-links">
          {profile.links.github && <a className="action action-secondary" href={profile.links.github} target="_blank" rel="noopener noreferrer"><GitBranch size={18} aria-hidden="true" /> GitHub</a>}
          {profile.links.linkedin && <a className="action action-secondary" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} aria-hidden="true" /> LinkedIn</a>}
          {profile.links.email && <a className="action action-secondary" href={`mailto:${profile.links.email}`}><Mail size={18} aria-hidden="true" /> {t.contact}</a>}
          {profile.links.resumePath && <a className="action action-secondary" href={profile.links.resumePath} download><Download size={18} aria-hidden="true" /> {t.download}</a>}
        </div>
        {(!profile.links.linkedin || !profile.links.email || !profile.links.resumePath) && <p className="profile-muted"><BookOpen size={16} aria-hidden="true" /> {t.pendingResources}</p>}
      </ProfileSection>
      <Suspense fallback={null}><PortfolioRepository locale={locale} /></Suspense>
      <PortfolioTerminal locale={locale} about={profile.about} skills={profile.skills} projects={projects.map(({ title, slug }) => ({ title, slug }))} contact={contact} />
    </main>
  );
}

function ProfileItems({ items, empty }: { items: string[]; empty: string }) {
  return items.length ? <ul className="profile-tags">{items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="profile-muted">{empty}</p>;
}