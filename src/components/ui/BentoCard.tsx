import type { LucideIcon } from "lucide-react";

interface BentoCardProps {
  icon: LucideIcon;
  index: string;
  title: string;
  description: string;
  tone?: "emerald" | "indigo";
}

export function BentoCard({ icon: Icon, index, title, description, tone = "emerald" }: BentoCardProps) {
  return (
    <article className="bento-card">
      <div className="card-top">
        <span className={`card-icon ${tone === "indigo" ? "indigo" : ""}`}>
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className="card-index" aria-hidden="true">{index}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}