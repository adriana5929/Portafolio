import { siteConfig } from "@/config/site";
import { after } from "next/server";
import { cachedVerifiedRepository, verifiedRepository } from "@/server/github";
import { dictionary, type Locale } from "@/i18n/locale";

export function PortfolioRepository({ locale }: { locale: Locale }) {
  const t = dictionary(locale);
  const repository = verifiedRepository(siteConfig.repository);
  after(async () => { await cachedVerifiedRepository(siteConfig.repository); });
  return <section className="section" aria-labelledby="source-title">
    <div className="section-heading"><h2 id="source-title">GitHub</h2></div>
    <div className="focus-panel"><div>
      <a className="action action-secondary" href={siteConfig.repository} target="_blank" rel="noopener noreferrer">{t.repository} ↗</a>
      {repository ? <p className="profile-muted">{t.verified} · {repository.name} · {t.checked} {repository.checkedAt.slice(0, 10)}
        {repository.language && ` · ${t.languageRepo}: ${repository.language}`}</p>
        : <p className="profile-muted">{locale === "es" ? "Consulta de GitHub pendiente o no disponible." : "GitHub verification is pending or unavailable."}</p>}
    </div></div>
  </section>;
}