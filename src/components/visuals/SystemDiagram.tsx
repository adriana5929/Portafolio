import type { Locale } from "@/i18n/locale";

export function SystemDiagram({ locale = "es" }: { locale?: Locale }) {
  return (
    <div className="system-visual" role="img" aria-label={locale === "es" ? "Diagrama conceptual de un sistema conectado a tres nodos" : "Conceptual diagram of a system connected to three nodes"}>
      <div className="visual-top" aria-hidden="true"><span>SYS / 01</span><span>{locale === "es" ? "ARQUITECTURA" : "ARCHITECTURE"}</span></div>
      <svg viewBox="0 0 420 270" fill="none" aria-hidden="true">
        <g stroke="var(--line)" strokeWidth="1.2">
          <circle cx="210" cy="135" r="100" />
          <circle cx="210" cy="135" r="73" strokeDasharray="4 5" />
          <path d="M25 135H110M310 135H395M210 18V35M210 235V254" />
        </g>
        <g stroke="var(--accent)" strokeWidth="1.7">
          <path d="M178 135H126L92 91H55M242 135H289L321 89H365M210 166V203L242 226H285" />
          <rect x="178" y="103" width="64" height="64" rx="13" fill="var(--surface-alt)" />
          <rect x="191" y="116" width="38" height="38" rx="7" />
          <path d="M190 99V103M201 99V103M219 99V103M230 99V103M190 167V172M201 167V172M219 167V172M230 167V172" />
          <circle cx="55" cy="91" r="5" fill="var(--surface)" />
          <circle cx="365" cy="89" r="5" fill="var(--surface)" />
          <circle cx="285" cy="226" r="5" fill="var(--surface)" />
        </g>
        <path d="M203 128L197 135L203 142M217 128L223 135L217 142" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="110" cy="135" r="3" fill="var(--indigo)" />
        <circle cx="310" cy="135" r="3" fill="var(--indigo)" />
      </svg>
      <div className="visual-bottom" aria-hidden="true"><span>{locale === "es" ? "● SISTEMA CONECTADO" : "● CONNECTED SYSTEM"}</span><span>FIG. 01</span></div>
    </div>
  );
}