"use client";

import { useState } from "react";

export function UploadControl({ onUploaded, accept = "image/png,image/jpeg,image/webp,application/pdf,video/mp4", label = "Cargar archivo (máximo 8 MB)" }: {
  onUploaded: (path: string) => void; accept?: string; label?: string;
}) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function upload(file?: File) {
    if (!file) return;
    const form = new FormData();
    form.set("file", file);
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) { setMessage(data.error ?? "Error al cargar."); return; }
      onUploaded(data.path);
      setMessage("Archivo cargado. Guarda el contenido para asociarlo.");
    } catch { setMessage("Error de conexión."); }
    finally { setBusy(false); }
  }
  return (
    <div className="upload-control">
      <label>{label}
        <input type="file" accept={accept} disabled={busy} onChange={(event) => {
          void upload(event.target.files?.[0]);
          event.target.value = "";
        }} />
      </label>
      {message && <small role="status">{message}</small>}
    </div>
  );
}