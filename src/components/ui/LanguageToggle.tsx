"use client";

import { useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { dictionary, type Locale } from "@/i18n/locale";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  function change() {
    const next = locale === "es" ? "en" : "es";
    document.cookie = `portfolio-locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    router.refresh();
  }
  return <button type="button" className="theme-button language-button" onClick={change}
    aria-label={dictionary(locale).language} title={dictionary(locale).language}>
    <Languages size={17} aria-hidden="true" />{locale === "es" ? "EN" : "ES"}
  </button>;
}