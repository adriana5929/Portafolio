"use client";

import { useState } from "react";

export function VerifyGithub({ url }: { url: string }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function verify() {
    setBusy(true);
    try {
      const response = await fetch("/api/admin/github", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
      const data = await response.json();
      setMessage(response.ok ? `Verificado en GitHub: ${data.name}` : data.error);
    } catch { setMessage("No se pudo conectar con GitHub."); }
    finally { setBusy(false); }
  }
  return <div><button type="button" className="action action-secondary" disabled={busy || !url} onClick={() => void verify()}>Verificar en GitHub</button>
    {message && <p role="status">{message}</p>}</div>;
}