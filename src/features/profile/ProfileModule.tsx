import Link from "next/link";
import { Download } from "lucide-react";
import { getProfile } from "@/services/profile";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { localProfile } from "@/i18n/content";
import { AcademicList } from "@/components/profile/AcademicList";
import { ProfileSection } from "@/components/profile/ProfileSection";

export async function ProfileModule({ section }: { section: "about" | "education" | "skills" }) {
  const locale = await getLocale();
  const t = dictionary(locale);
  const profile = localProfile(getProfile(), locale);
  const title = section === "about" ? t.about : section === "education" ? t.education : t.skills;
  const lists = [
    { title: t.skills, items: profile.skills, empty: t.pendingSkills },
    { title: t.interests, items: profile.interests, empty: t.pendingInterests },
    { title: t.goals, items: profile.goals, empty: t.pendingGoals },
  ];
  return <main id="contenido" className="shell module-page">
    <p className="code-label">{"// "}{locale === "es" ? "Perfil" : "Profile"}</p><h1>{title}</h1>
    {section === "about" && <><div className="detail-panel"><p>{profile.about}</p></div>
      <p className="profile-degree">{profile.degree}</p><p className="profile-muted">{profile.university}{!profile.universityConfirmed && ` · ${t.confirm}`}</p>
      {profile.links.resumePath && <a className="action action-secondary" href={profile.links.resumePath} download><Download size={16} aria-hidden="true" /> {t.download}</a>}
      <p><Link className="text-link" href="/contacto">{t.contact} →</Link></p></>}
    {section === "education" && <>
      <AcademicList entries={profile.education} universityConfirmed={profile.universityConfirmed} locale={locale} />
      <ProfileSection id="trayectoria" index="02" title={t.timeline} locale={locale}>
        <AcademicList entries={profile.timeline} universityConfirmed={profile.universityConfirmed} timeline locale={locale} />
      </ProfileSection></>}
    {section === "skills" && lists.map((list) => <section className="section" key={list.title}>
      <h2>{list.title}</h2>{list.items.length ? <ul className="profile-tags">{list.items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="profile-muted">{list.empty}</p>}
    </section>)}
  </main>;
}