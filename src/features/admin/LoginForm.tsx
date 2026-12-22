"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: form.get("password") }),
      });
      if (response.ok) { router.replace("/admin"); router.refresh(); return; }
      const data = await response.json();
      setError(data.error ?? "No se pudo iniciar sesión.");
    } catch { setError("No se pudo conectar con el servidor."); }
    finally { setBusy(false); }
  }
  return (
    <form className="admin-login detail-panel" onSubmit={login}>
      <h1>Acceso administrativo</h1>
      <label>Contraseña<input type="password" name="password" autoComplete="current-password" required maxLength={256} /></label>
      <button className="action action-primary" disabled={busy}>{busy ? "Ingresando…" : "Iniciar sesión"}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}