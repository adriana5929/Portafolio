"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteMessage({ id }: { id: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  async function remove() {
    if (!window.confirm("¿Eliminar este mensaje de forma permanente?")) return;
    try {
      const response = await fetch(`/api/admin/mensajes?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      if (!response.ok) { setError("No se pudo eliminar."); return; }
      router.refresh();
    } catch { setError("Error de conexión."); }
  }
  return <><button className="action danger" onClick={() => void remove()}>Eliminar mensaje</button>{error && <p role="alert">{error}</p>}</>;
}