import Link from "next/link";
import { Network } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";

export async function SiteHeader() {
  const locale = await getLocale();
  const t = dictionary(locale);
  const label = locale === "es" ? "Navegación principal" : "Main navigation";
  const links = [
    { href: "/#inicio", label: t.home }, { href: "/#sobre-mi", label: t.about },
    { href: "/#formacion", label: t.education }, { href: "/proyectos", label: t.projects },
    { href: "/laboratorio", label: t.lab }, { href: "/publicaciones", label: t.blog },
    { href: "/#contacto", label: t.contact }, { href: "/admin", label: t.admin },
  ];
  return <header className="site-header"><div className="shell nav-inner">
    <Link href="/#inicio" className="brand"><span className="brand-mark"><Network size={22} aria-hidden="true" /></span>{t.portfolio}</Link>
    <nav className="nav-links desktop-navigation" aria-label={label}>
      {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
    </nav>
    <div className="nav-controls"><LanguageToggle locale={locale} /><ThemeToggle locale={locale} />
      <MobileNavigation links={links} label={locale === "es" ? "Menú" : "Menu"} /></div>
  </div></header>;
}