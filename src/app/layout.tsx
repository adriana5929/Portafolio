import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getLocale } from "@/server/locale";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Portafolio | Ingeniería de Sistemas", template: "%s | Portafolio" },
  description: "Portafolio académico y profesional de Ingeniería de Sistemas.",
};

const themeScript = `try {
  var saved = localStorage.getItem('portfolio-theme');
  document.documentElement.dataset.theme = saved === 'light' || saved === 'dark'
    ? saved : (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
} catch (_) {}`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html lang={locale} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#contenido">{locale === "es" ? "Saltar al contenido" : "Skip to content"}</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}