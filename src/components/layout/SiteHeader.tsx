import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { PortfolioNavigation } from "@/components/layout/PortfolioNavigation";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { getProfile } from "@/services/profile";

export async function SiteHeader() {
  const locale = await getLocale();
  const t = dictionary(locale);
  const firstName = getProfile().name.split(" ")[0].toLowerCase();
  const primary = [
    { href: "/", label: t.home }, { href: "/proyectos", label: t.projects },
    { href: "/sobre-mi", label: t.about }, { href: "/contacto", label: t.contact },
  ];
  const extra = [
    { href: "/formacion", label: t.education }, { href: "/habilidades", label: t.skills },
    { href: "/laboratorio", label: t.lab }, { href: "/publicaciones", label: t.blog },
    { href: "/terminal", label: t.terminal }, { href: "/admin", label: t.admin },
  ];
  return <header className="site-header"><div className="shell nav-inner">
    <Link href="/" className="code-brand" aria-label={t.home}>&lt;{firstName} /&gt;</Link>
    <div className="header-right"><PortfolioNavigation primary={primary} extra={extra}
      label={locale === "es" ? "Navegación principal" : "Main navigation"} more={locale === "es" ? "Más" : "More"}
      menu={locale === "es" ? "Menú" : "Menu"} />
      <div className="nav-controls"><LanguageToggle locale={locale} /><ThemeToggle locale={locale} /></div>
    </div>
  </div></header>;
}