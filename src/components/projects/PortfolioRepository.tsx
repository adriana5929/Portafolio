import { siteConfig } from "@/config/site";
import { cachedVerifiedRepository } from "@/server/github";
import { dictionary, type Locale } from "@/i18n/locale";

export async function PortfolioRepository({ locale }: { locale: Locale }) {
  const t = dictionary(locale);
  const repository = await cachedVerifiedRepository(siteConfig.repository);
  return <section className="section" aria-labelledby="source-title">
    <div className="section-heading"><h2 id="source-title">GitHub</h2></div>
    <div className="focus-panel"><div>
      <a className="action action-secondary" href={siteConfig.repository} target="_blank" rel="noopener noreferrer">{t.repository} ↗</a>
      {repository ? <p className="profile-muted">{t.verified} · {repository.name} · {t.checked} {repository.checkedAt.slice(0, 10)}
        {repository.language && ` · ${t.languageRepo}: ${repository.language}`}</p>
        : <p className="profile-muted">{locale === "es" ? "No se pudo consultar GitHub en este momento." : "GitHub could not be checked at this time."}</p>}
    </div></div>
  </section>;
}