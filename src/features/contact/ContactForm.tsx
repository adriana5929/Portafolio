"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import type { Locale } from "@/i18n/locale";

export function ContactForm({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [status, setStatus] = useState<"idle" | "busy" | "sent" | "error">("idle");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("busy");
    try {
      const response = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), message: data.get("message") }) });
      if (!response.ok) { setStatus("error"); return; }
      form.reset();
      setStatus("sent");
    } catch { setStatus("error"); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <h2 className="code-label">{"// "}{en ? "Send a message" : "Enviar un mensaje"}</h2>
    <label><span>{en ? "Name" : "Nombre"}</span><input placeholder={en ? "Your name" : "Tu nombre"} name="name" required maxLength={100} autoComplete="name" /></label>
    <label><span>{en ? "Email" : "Correo"}</span><input placeholder="you@example.com" name="email" type="email" required maxLength={254} autoComplete="email" /></label>
    <label><span>{en ? "Message" : "Mensaje"}</span><textarea placeholder={en ? "Write your message..." : "Escribe tu mensaje..."} name="message" required maxLength={2000} rows={5} /></label>
    <p className="profile-muted">{en ? "Your details will be stored privately for a reply." : "Tus datos se guardarán de forma privada para responderte."}</p>
    <button className="action action-primary" disabled={status === "busy"}>{en ? "Send message" : "Enviar mensaje"} <Send size={16} aria-hidden="true" /></button>
    {status === "sent" && <p role="status">{en ? "Message received." : "Mensaje recibido."}</p>}
    {status === "error" && <p role="alert">{en ? "Could not send. Try again later." : "No se pudo enviar. Intenta más tarde."}</p>}
  </form>;
}