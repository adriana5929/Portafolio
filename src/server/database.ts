import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { homedir } from "node:os";
import { projects } from "@/data/projects";
import { personalProfile } from "@/data/profile";

let connection: DatabaseSync | undefined;

export function database() {
  if (connection) return connection;
  const dataHome = process.env.LOCALAPPDATA ?? process.env.XDG_DATA_HOME ?? path.join(homedir(), ".local", "share");
  const filename = path.resolve(/*turbopackIgnore: true*/ process.env.PORTFOLIO_DB_PATH ?? path.join(dataHome, "PortafolioIngenieriaSistemas", "portfolio.sqlite"));
  mkdirSync(path.dirname(filename), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS content (
      kind TEXT NOT NULL, id TEXT NOT NULL, draft TEXT NOT NULL, published TEXT,
      updated_at TEXT NOT NULL, PRIMARY KEY (kind, id)
    );
    CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS login_limits (key TEXT PRIMARY KEY, attempts INTEGER NOT NULL, reset INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS messages (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY, mime TEXT NOT NULL, name TEXT NOT NULL, bytes BLOB NOT NULL
    );
  `);
  db.exec("BEGIN IMMEDIATE");
  try {
    if (!db.prepare("SELECT value FROM metadata WHERE key = ?").get("seed-v1")) {
      const insert = db.prepare("INSERT OR IGNORE INTO content (kind,id,draft,published,updated_at) VALUES (?,?,?,?,?)");
      const now = new Date().toISOString();
      const seed = (kind: string, id: string, value: unknown) => {
        const json = JSON.stringify(value);
        insert.run(kind, id, json, json, now);
      };
      seed("profile", "main", personalProfile);
      for (const project of projects) seed("projects", project.slug, project);
      db.prepare("INSERT INTO metadata (key,value) VALUES (?,?)").run("seed-v1", "complete");
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    db.close();
    throw error;
  }
  connection = db;
  return db;
}

export type ContentKind = "profile" | "projects" | "publications" | "lab";
export type ContentRow = { kind: ContentKind; id: string; draft: string; published: string | null; updated_at: string };

export function listContent(kind: ContentKind) {
  return database().prepare("SELECT * FROM content WHERE kind = ? ORDER BY updated_at DESC, id").all(kind) as ContentRow[];
}
export function readContent(kind: ContentKind, id: string) {
  return database().prepare("SELECT * FROM content WHERE kind = ? AND id = ?").get(kind, id) as ContentRow | undefined;
}
export function publishedContent<T>(kind: ContentKind): T[] {
  const rows = database().prepare("SELECT published FROM content WHERE kind = ? AND published IS NOT NULL ORDER BY updated_at DESC, id").all(kind) as { published: string }[];
  return rows.map((row) => JSON.parse(row.published) as T);
}
export function saveContent(kind: ContentKind, id: string, value: unknown, publish: boolean) {
  const json = JSON.stringify(value);
  const now = new Date().toISOString();
  database().prepare(`
    INSERT INTO content (kind,id,draft,published,updated_at) VALUES (?,?,?,?,?)
    ON CONFLICT(kind,id) DO UPDATE SET draft=excluded.draft,
      published=CASE WHEN ? = 1 THEN excluded.published ELSE content.published END,
      updated_at=excluded.updated_at
  `).run(kind, id, json, publish ? json : null, now, publish ? 1 : 0);
}
export function deleteContent(kind: ContentKind, id: string) {
  return database().prepare("DELETE FROM content WHERE kind = ? AND id = ?").run(kind, id).changes;
}
export function isPublishedAsset(assetPath: string) {
  const rows = database().prepare("SELECT published FROM content WHERE published IS NOT NULL").all() as { published: string }[];
  return rows.some((row) => containsValue(JSON.parse(row.published), assetPath));
}
function containsValue(value: unknown, target: string): boolean {
  if (value === target) return true;
  if (Array.isArray(value)) return value.some((item) => containsValue(item, target));
  if (value && typeof value === "object") return Object.values(value).some((item) => containsValue(item, target));
  return false;
}