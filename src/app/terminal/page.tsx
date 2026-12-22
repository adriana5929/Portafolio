import { PortfolioTerminal } from "@/features/terminal/PortfolioTerminal";
import { getProfile } from "@/services/profile";
import { getProjects } from "@/services/projects";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { localProfile, localProject } from "@/i18n/content";
import { pageMetadata } from "@/server/seo";

export const metadata = pageMetadata("Terminal", "Terminal interactiva del portafolio.", "/terminal");
export default async function Page() {
  const locale = await getLocale();
  const profile = localProfile(getProfile(), locale);
  const t = dictionary(locale);
  const contact = [
    ...(profile.links.github ? [{ label: "GitHub", href: profile.links.github }] : []),
    ...(profile.links.linkedin ? [{ label: "LinkedIn", href: profile.links.linkedin }] : []),
    ...(profile.links.email ? [{ label: profile.links.email, href: `mailto:${profile.links.email}` }] : []),
  ];
  return <main id="contenido" className="shell module-page"><p className="code-label">{"// "}CLI</p><h1>{t.terminal}</h1>
    <PortfolioTerminal locale={locale} about={profile.about} skills={profile.skills}
      projects={getProjects().map((p) => localProject(p, locale))} contact={contact} /></main>;
}