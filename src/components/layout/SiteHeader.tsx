import Link from "next/link";
import { Network } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";

export async function SiteHeader() {
  const locale = await getLocale();
  const t = dictionary(locale);
  return <header className="site-header"><div className="shell nav-inner">
    <Link href="/#inicio" className="brand"><span className="brand-mark"><Network size={22} aria-hidden="true" /></span>{t.portfolio}</Link>
    <nav className="nav-links" aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>
      <Link href="/#inicio">{t.home}</Link><Link href="/#sobre-mi">{t.about}</Link>
      <Link href="/#formacion">{t.education}</Link><Link href="/proyectos">{t.projects}</Link>
      <Link href="/laboratorio">{t.lab}</Link><Link href="/publicaciones">{t.blog}</Link>
      <Link href="/#contacto">{t.contact}</Link><Link href="/admin">{t.admin}</Link>
      <LanguageToggle locale={locale} /><ThemeToggle locale={locale} />
    </nav>
  </div></header>;
}