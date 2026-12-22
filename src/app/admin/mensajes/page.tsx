import Link from "next/link";
import { redirect } from "next/navigation";
import { authenticated } from "@/server/auth";
import { listMessages } from "@/server/messages";
import { DeleteMessage } from "@/features/admin/DeleteMessage";

export default async function MessagesPage() {
  if (!(await authenticated())) redirect("/admin");
  const messages = listMessages();
  return <main id="contenido" className="shell module-page"><Link href="/admin" className="text-link">← Panel administrativo</Link>
    <h1>Mensajes de contacto</h1>
    {messages.length ? <div className="message-list">{messages.map((item) => <article className="detail-panel" key={item.id}>
      <h2>{item.name}</h2><p>{item.email} · {item.created_at.slice(0, 10)}</p>
      <p className="publication-body">{item.message}</p><DeleteMessage id={item.id} />
    </article>)}</div> : <p className="profile-muted">No hay mensajes.</p>}
  </main>;
}