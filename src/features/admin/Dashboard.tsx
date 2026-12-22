"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ContentKind } from "@/server/database";
import { ContentEditor, type AdminRecord } from "./ContentEditor";

type Records = Record<ContentKind, AdminRecord[]>;
const labels: Record<ContentKind, string> = { profile: "Perfil y formación", projects: "Proyectos", publications: "Bitácora", lab: "Laboratorio" };

export function Dashboard({ initial }: { initial: Records }) {
  const router = useRouter();
  const [records, setRecords] = useState(initial);
  const [kind, setKind] = useState<ContentKind>("projects");
  const [selected, setSelected] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  const record = records[kind].find((item) => item.id === selected) ?? null;
  async function refresh() {
    const response = await fetch(`/api/admin/content/${kind}`, { cache: "no-store" });
    if (!response.ok) { setError("No se pudo actualizar la lista."); return; }
    const data = await response.json() as AdminRecord[];
    setRecords((previous) => ({ ...previous, [kind]: data }));
    if (selected === null && data.length) {
      const newest = data[0];
      setSelected(newest.id);
    }
  }
  async function remove(id: string) {
    if (!window.confirm("¿Eliminar este contenido y su versión publicada?")) return;
    const response = await fetch(`/api/admin/content/${kind}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!response.ok) { setError("No se pudo eliminar."); return; }
    setSelected(null);
    setVersion((v) => v + 1);
    await refresh();
  }
  async function logout() {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (response.ok) { router.replace("/admin"); router.refresh(); }
    else setError("No se pudo cerrar sesión.");
  }
  return (
    <div className="admin-dashboard">
      <div className="admin-title"><div><span className="eyebrow">Área privada</span><h1>Panel administrativo</h1></div>
        <div className="resource-links"><Link className="action action-secondary" href="/admin/mensajes">Mensajes de contacto</Link><button className="action action-secondary" onClick={() => void logout()}>Cerrar sesión</button></div>
      </div>
      <div className="admin-tabs" aria-label="Secciones administrativas">
        {(Object.keys(labels) as ContentKind[]).map((item) => <button key={item} aria-pressed={kind === item} className="action action-secondary"
          onClick={() => { setKind(item); setSelected(item === "profile" ? "main" : null); setVersion((v) => v + 1); }}>{labels[item]}</button>)}
      </div>
      <div className="admin-layout">
        <aside className="admin-list">
          {kind !== "profile" && <button className="action action-primary" onClick={() => { setSelected(null); setVersion((v) => v + 1); }}>Crear contenido</button>}
          {records[kind].map((item) => <button key={item.id} className="admin-list-item" aria-current={selected === item.id ? "true" : undefined}
            onClick={() => { setSelected(item.id); setVersion((v) => v + 1); }}>
            {String(item.draft.title ?? item.draft.name ?? item.id)}<small>{item.published ? "Publicado" : "Borrador"}</small>
          </button>)}
        </aside>
        <div className="admin-editor">
          <h2>{record ? "Editar contenido" : "Crear contenido"}</h2>
          <ContentEditor key={`${kind}-${selected ?? "new"}-${version}`} kind={kind} record={record}
            onSaved={() => void refresh()} onDelete={(id) => void remove(id)} />
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}