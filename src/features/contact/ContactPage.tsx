import { GitBranch, Link2, Mail, FileDown } from "lucide-react";
import { getProfile } from "@/services/profile";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { ContactForm } from "./ContactForm";

export async function ContactPage() {
  const locale = await getLocale();
  const t = dictionary(locale);
  const en = locale === "en";
  const { links } = getProfile();
  const connections = [
    ...(links.github ? [{ label: "GitHub", href: links.github, text: links.github, Icon: GitBranch }] : []),
    ...(links.linkedin ? [{ label: "LinkedIn", href: links.linkedin, text: links.linkedin, Icon: Link2 }] : []),
    ...(links.email ? [{ label: en ? "Email" : "Correo", href: `mailto:${links.email}`, text: links.email, Icon: Mail }] : []),
  ];
  return <main id="contenido" className="shell module-page">
    <p className="code-label">{"// "}{en ? "Get in touch" : "Conectar"}</p><h1>{t.contact}</h1>
    <p className="module-intro">{en ? "Find my published contact channels below." : "Encuentra mis canales de contacto publicados."}</p>
    <div className="contact-grid">
      <ContactForm locale={locale} />
      <section className="contact-connections"><h2 className="code-label">{"// "}{en ? "Connect" : "Canales"}</h2>
        {connections.map(({ label, href, text, Icon }) => <a key={label} className="connection-card" href={href}
          target={href.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer">
          <span className="connection-icon"><Icon size={20} aria-hidden="true" /></span><span><strong>{label}</strong><small>{text}</small></span>
        </a>)}
        {links.resumePath && <a className="connection-card" href={links.resumePath} download><FileDown size={20} aria-hidden="true" />{t.download}</a>}
        {!connections.length && <p className="profile-muted">{t.noContact}</p>}

      </section>
    </div>
  </main>;
}