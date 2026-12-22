import type { ReactNode } from "react";
import type { Locale } from "@/i18n/locale";

export function ProfileSection({ id, index, title, children, locale = "es" }: {
  id: string; index: string; title: string; children: ReactNode; locale?: Locale;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <div><span className="section-kicker">{index} / {locale === "es" ? "PERFIL" : "PROFILE"}</span><h2 id={`${id}-title`}>{title}</h2></div>
      </div>
      {children}
    </section>
  );
}