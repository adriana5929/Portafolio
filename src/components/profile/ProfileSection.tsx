import type { ReactNode } from "react";

export function ProfileSection({ id, index, title, children }: {
  id: string; index: string; title: string; children: ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <div><span className="section-kicker">{index} / PERFIL</span><h2 id={`${id}-title`}>{title}</h2></div>
      </div>
      {children}
    </section>
  );
}