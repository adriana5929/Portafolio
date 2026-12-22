"use client";

import { useState } from "react";
import { dictionary, type Locale } from "@/i18n/locale";

export function TechnicalVisuals({ nodes, edges, steps, locale }: {
  nodes?: string[]; edges?: string[]; steps?: string[]; locale: Locale;
}) {
  const t = dictionary(locale);
  const [step, setStep] = useState(0);
  const list = nodes ?? [];
  const sequence = steps ?? [];
  const connections = (edges ?? []).flatMap((edge) => {
    const [a, b] = edge.split("->").map((part) => Number(part.trim()) - 1);
    return Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b >= 0 && a < list.length && b < list.length ? [[a, b]] : [];
  });
  return <>
    {list.length > 0 && <section className="section"><h2>{t.diagram}</h2>
      <div className="technical-diagram">
        <svg viewBox={`0 0 360 ${list.length * 68 + 12}`} role="img" aria-label={t.diagram}>
          <defs><marker id="diagram-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="var(--accent)" /></marker></defs>
          {connections.map(([a, b], i) => <path key={i} d={`M 300 ${40 + a * 68} H ${326 + (i % 3) * 7} V ${40 + b * 68} H 300`}
            stroke="var(--accent)" fill="none" strokeWidth="1.6" markerEnd="url(#diagram-arrow)" />)}
          {list.map((label, i) => <g key={i}><rect x="12" y={14 + i * 68} width="288" height="48" rx="10" fill="var(--surface-alt)" stroke="var(--line)" />
            <text x="24" y={43 + i * 68} fill="var(--text)" fontSize="13">{`${i + 1}. ${label.length > 32 ? label.slice(0, 31) + "…" : label}`}</text></g>)}
        </svg>
        <ol>{list.map((label, i) => <li key={i}>{i + 1}. {label}</li>)}</ol>
        {connections.length > 0 && <ul>{connections.map(([a, b], i) => <li key={i}>{list[a]} → {list[b]}</li>)}</ul>}
      </div>
    </section>}
    {sequence.length > 0 && <section className="section"><h2>{t.steps}</h2>
      <div className="focus-panel"><div>
        <p aria-live="polite">{step + 1} / {sequence.length} · {sequence[step]}</p>
        <div className="resource-links">
          {step > 0 && <button className="action action-secondary" onClick={() => setStep(step - 1)}>{t.previous}</button>}
          {step < sequence.length - 1 && <button className="action action-secondary" onClick={() => setStep(step + 1)}>{t.next}</button>}
        </div>
      </div></div>
    </section>}
  </>;
}