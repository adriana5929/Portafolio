"use client";

import { useState } from "react";
import Link from "next/link";
import { Terminal } from "lucide-react";
import { dictionary, type Locale } from "@/i18n/locale";

type Item = { text: string; links?: { label: string; href: string }[] };
export function PortfolioTerminal({ locale, about, skills, projects, contact }: {
  locale: Locale; about: string; skills: string[]; projects: { title: string; slug: string }[];
  contact: { label: string; href: string }[];
}) {
  const t = dictionary(locale);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Item[]>([]);
  function execute(event: React.FormEvent) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    setInput("");
    if (!command) return;
    if (command === "clear") { setHistory([]); return; }
    const commands: Record<string, Item> = {
      help: { text: `${t.helpText}: help, about, projects, skills, contact, clear` },
      about: { text: about },
      projects: { text: projects.length ? t.projects : t.noProjects, links: projects.map((p) => ({ label: p.title, href: `/proyectos/${p.slug}` })) },
      skills: { text: skills.join(" · ") || t.noSkills },
      contact: { text: contact.length ? t.contact : t.noContact, links: contact },
    };
    setHistory((previous) => [...previous, { text: `› ${command}` }, Object.hasOwn(commands, command) ? commands[command] : { text: t.unknown }].slice(-60));
  }
  return (
    <section className="section" aria-labelledby="terminal-title">
      <div className="section-heading"><h2 id="terminal-title"><Terminal size={23} aria-hidden="true" /> {t.terminal}</h2></div>
      <div className="terminal-panel">
        <p className="profile-muted">{t.terminalHint}</p>
        <div className="terminal-history" aria-live="polite" aria-relevant="additions">
          {history.map((item, index) => <div key={index}><p>{item.text}</p>
            {item.links?.map((link) => link.href.startsWith("/") ?
              <Link key={link.href} href={link.href}>{link.label}</Link> :
              <a key={link.href} href={link.href} target={link.href.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer">{link.label}</a>)}
          </div>)}
        </div>
        <form className="terminal-input" onSubmit={execute}>
          <span aria-hidden="true">›</span>
          <input aria-label={t.command} value={input} onChange={(event) => setInput(event.target.value)} maxLength={80} autoComplete="off" spellCheck={false} />
          <button className="action action-secondary">{t.run}</button>
        </form>
      </div>
    </section>
  );
}