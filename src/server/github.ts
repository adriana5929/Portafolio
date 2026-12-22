import { database } from "@/server/database";

export interface VerifiedRepository {
  url: string; name: string; language: string | null; checkedAt: string;
}

export function repositoryUrl(input: string) {
  try {
    const url = new URL(input);
    if (url.protocol !== "https:" || url.hostname !== "github.com" || url.port || url.username || url.password || url.search || url.hash) return null;
    const match = /^\/([a-zA-Z0-9-]+)\/([a-zA-Z0-9_.-]+?)\/?$/.exec(url.pathname);
    if (!match || match[2] === "." || match[2] === "..") return null;
    return `https://github.com/${match[1]}/${match[2].replace(/\.git$/i, "")}`;
  } catch { return null; }
}

export function verifiedRepository(input?: string): VerifiedRepository | null {
  const url = input && repositoryUrl(input);
  if (!url) return null;
  const row = database().prepare("SELECT value FROM metadata WHERE key=?").get("github:" + url.toLowerCase()) as { value: string } | undefined;
  return row ? JSON.parse(row.value) as VerifiedRepository : null;
}

export async function verifyRepository(input: string): Promise<VerifiedRepository | null> {
  const url = repositoryUrl(input);
  if (!url) return null;
  const name = url.slice("https://github.com/".length);
  const response = await fetch(`https://api.github.com/repos/${name}`, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-verifier" },
    redirect: "error", signal: AbortSignal.timeout(8000), cache: "no-store",
  });
  if (!response.ok) throw new Error("GitHub no pudo confirmar el repositorio público.");
  const data = await response.json() as { full_name?: string; private?: boolean; language?: string | null };
  if (data.private || !data.full_name || data.full_name.toLowerCase() !== name.toLowerCase()) return null;
  const result = { url, name: data.full_name, language: data.language ?? null, checkedAt: new Date().toISOString() };
  database().prepare("INSERT OR REPLACE INTO metadata (key,value) VALUES (?,?)").run("github:" + url.toLowerCase(), JSON.stringify(result));
  return result;
}
const retryAfter = new Map<string, number>();
export async function cachedVerifiedRepository(input: string) {
  const repository = verifiedRepository(input);
  const now = Date.now();
  if (repository && now - Date.parse(repository.checkedAt) <= 3600000) return repository;
  if (now < (retryAfter.get(input) ?? 0)) return repository;
  try {
    return await verifyRepository(input) ?? repository;
  } catch {
    retryAfter.set(input, now + 60000);
    return repository;
  }
}