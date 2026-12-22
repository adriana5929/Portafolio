"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { ContentKind } from "@/server/database";
import { fields, type Field } from "./fields";
import { UploadControl } from "./UploadControl";
import { VerifyGithub } from "./VerifyGithub";

export type EditorRecord = Record<string, unknown>;
export interface AdminRecord { id: string; draft: EditorRecord; published: boolean; updatedAt: string }

function getValue(object: EditorRecord, path: string): unknown {
  return path.split(".").reduce<unknown>((value, part) => value && typeof value === "object" ? (value as EditorRecord)[part] : undefined, object);
}
function setValue(object: EditorRecord, path: string, value: unknown) {
  const copy = structuredClone(object);
  const parts = path.split(".");
  let cursor = copy;
  for (const part of parts.slice(0, -1)) {
    if (!cursor[part] || typeof cursor[part] !== "object") cursor[part] = {};
    cursor = cursor[part] as EditorRecord;
  }
  cursor[parts[parts.length - 1]] = value;
  return copy;
}
function clean(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(clean).filter((item) => item !== undefined);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]).filter(([, item]) => item !== undefined));
  }
  if (typeof value === "string" && !value.trim()) return undefined;
  return value;
}
function payload(value: EditorRecord, kind: ContentKind) {
  const result = clean(value) as EditorRecord;
  if (kind === "profile") {
    result.university ??= "";
    result.about ??= "";
    result.links ??= {};
  }
  if (kind === "publications" || kind === "lab") { result.summary ??= ""; result.body ??= ""; }
  return result;
}

export function ContentEditor({ kind, record, onSaved, onDelete }: {
  kind: ContentKind; record: AdminRecord | null; onSaved: () => void; onDelete: (id: string) => void;
}) {
  const [value, setState] = useState<EditorRecord>(record?.draft ?? (
    kind === "projects" ? { title: "", slug: "", featured: false, technologies: [], media: [] }
      : kind === "lab" ? { title: "", slug: "", category: "Práctica", summary: "", body: "", media: [] }
        : { title: "", slug: "", summary: "", body: "" }
  ));
  const [savedId, setSavedId] = useState(record?.id);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  function update(path: string, next: unknown) { setState((previous) => setValue(previous, path, next)); }
  async function save(publish: boolean) {
    const id = savedId ?? String(value.slug ?? "");
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`/api/admin/content/${kind}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, content: payload(value, kind), publish, create: !savedId }),
      });
      const data = await response.json();
      if (!response.ok) { setMessage([data.error, ...(data.details ?? [])].join(" ")); return; }
      setSavedId(id);
      setMessage(publish ? "Contenido publicado." : "Borrador guardado.");
      onSaved();
    } catch { setMessage("Error de conexión."); }
    finally { setBusy(false); }
  }
  return (
    <form className="editor-form" onSubmit={(event) => { event.preventDefault(); void save(false); }}>
      {fields[kind].map((field) => (
        <FieldControl key={field.path} field={field} value={getValue(value, field.path)}
          disabled={field.path === "slug" && Boolean(savedId)} onChange={(next) => update(field.path, next)} />
      ))}
      <div className="editor-actions">
        <button className="action action-secondary" disabled={busy} type="submit">Guardar borrador</button>
        <button className="action action-primary" disabled={busy} type="button" onClick={() => void save(true)}>Publicar cambios</button>
        {savedId && <Link className="action action-secondary" href={`/admin/vista-previa/${kind}/${savedId}`} target="_blank">Vista previa guardada</Link>}
        {savedId && kind !== "profile" && <button type="button" className="action danger" onClick={() => onDelete(savedId)}>Eliminar</button>}
      </div>
      {message && <p role="status">{message}</p>}
    </form>
  );
}

function FieldControl({ field, value, onChange, disabled }: {
  field: Field; value: unknown; onChange: (value: unknown) => void; disabled?: boolean;
}) {
  if (field.type === "boolean") return <label className="check-field"><input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />{field.label}</label>;
  if (field.type === "entries" || field.type === "media") {
    const rows = Array.isArray(value) ? value as EditorRecord[] : [];
    const media = field.type === "media";
    function changeRow(index: number, key: string, next: unknown) {
      onChange(rows.map((row, i) => i === index ? { ...row, [key]: next } : row));
    }
    return (
      <fieldset className="repeat-field">
        <legend>{field.label}</legend>
        {rows.map((row, index) => (
          <div className="repeat-row" key={index}>
            {media ? <>
              <label>Tipo<select value={String(row.type ?? "image")} onChange={(e) => changeRow(index, "type", e.target.value)}><option value="image">Imagen</option><option value="video">Video</option></select></label>
              <label>Ruta del archivo<input value={String(row.src ?? "")} onChange={(e) => changeRow(index, "src", e.target.value)} /></label>
              <UploadControl accept="image/png,image/jpeg,image/webp,video/mp4" onUploaded={(path) => changeRow(index, "src", path)} />
              {row.type === "video" && <UploadControl accept="text/vtt,.vtt" onUploaded={(path) => changeRow(index, "captionsPath", path)} />}
              {["alt", "caption", "captionsPath"].map((key) => <label key={key}>{({ alt: "Descripción accesible", caption: "Pie de foto", captionsPath: "Ruta de subtítulos VTT opcional" } as Record<string,string>)[key]}<input value={String(row[key] ?? "")} onChange={(e) => changeRow(index, key, e.target.value)} /></label>)}
            </> : <>
              {["title", "institution", "period", "note", "englishTitle", "englishNote"].map((key) => <label key={key}>{({ title: "Título", institution: "Institución", period: "Periodo", note: "Nota", englishTitle: "Título en inglés", englishNote: "Nota en inglés" } as Record<string,string>)[key]}<input value={String(row[key] ?? "")} onChange={(e) => changeRow(index, key, e.target.value)} /></label>)}
              <label>Estado<select value={String(row.status ?? "Por confirmar")} onChange={(e) => changeRow(index, "status", e.target.value)}>{["En curso", "Finalizada", "Por confirmar"].map((status) => <option key={status}>{status}</option>)}</select></label>
            </>}
            <button type="button" className="action danger" onClick={() => onChange(rows.filter((_, i) => i !== index))}>Quitar</button>
          </div>
        ))}
        <button type="button" className="action action-secondary" onClick={() => onChange([...rows, media ? { type: "image", src: "", alt: "" } : { title: "", status: "Por confirmar" }])}>Añadir elemento</button>
      </fieldset>
    );
  }
  if (field.type === "labCategory") return <label>{field.label}<select value={String(value ?? "Práctica")} onChange={(e) => onChange(e.target.value)}>{["Práctica", "Experimento", "Demostración"].map((item) => <option key={item}>{item}</option>)}</select></label>;
  if (field.type === "category") return <label>{field.label}<select value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}><option value="">Por definir</option><option>Académico</option><option>Personal</option></select></label>;
  if (field.path === "photoPath") {
    const src = String(value ?? "");
    const preview = /^\/(?!\/)[a-zA-Z0-9_./-]+$/.test(src) && !src.includes("..");
    return <div className="editor-field photo-editor">
      <h3>Foto de portada</h3>
      <p className="profile-muted">Carga una imagen JPG, PNG o WebP. Aparecerá circular al publicar el perfil.</p>
      {preview && <div className="photo-editor-preview"><Image unoptimized src={src} alt="Vista previa de la fotografía" width={112} height={112} /></div>}
      <UploadControl label="Seleccionar foto de portada" accept="image/png,image/jpeg,image/webp" onUploaded={onChange} />
      {src && <button type="button" className="action action-secondary" onClick={() => onChange("")}>Quitar fotografía</button>}
    </div>;
  }
  const stringValue = field.type === "list" && Array.isArray(value) ? value.join("\n") : String(value ?? "");
  return (
    <div className="editor-field">
      <label>{field.label}
        {field.type === "long" || field.type === "list"
          ? <textarea rows={field.type === "long" ? 5 : 3} value={stringValue} onChange={(e) => onChange(field.type === "list" ? e.target.value.split("\n") : e.target.value)} />
          : <input disabled={disabled} value={stringValue} onChange={(e) => onChange(e.target.value)} />}
      </label>
      {field.type === "asset" && <UploadControl onUploaded={onChange} />}
      {field.path === "repositoryUrl" && <VerifyGithub key={stringValue} url={stringValue} />}
    </div>
  );
}