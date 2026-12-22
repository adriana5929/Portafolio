import { randomUUID } from "node:crypto";
import { database } from "@/server/database";
import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(1).max(2000),
}).strict();

export function storeMessage(input: z.infer<typeof messageSchema>) {
  const db = database();
  const now = Date.now();
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare(`INSERT INTO login_limits (key,attempts,reset) VALUES ('contact',1,?)
      ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN reset <= ? THEN 1 ELSE attempts+1 END,
        reset=CASE WHEN reset <= ? THEN excluded.reset ELSE reset END`).run(now + 3600000, now, now);
    const limit = db.prepare("SELECT attempts FROM login_limits WHERE key='contact'").get() as { attempts: number };
    if (limit.attempts > 30) { db.exec("COMMIT"); return false; }
    db.prepare("INSERT INTO messages (id,name,email,message,created_at) VALUES (?,?,?,?,?)")
      .run(randomUUID(), input.name, input.email, input.message, new Date(now).toISOString());
    db.exec("COMMIT");
    return true;
  } catch (error) { db.exec("ROLLBACK"); throw error; }
}

export function listMessages() {
  return database().prepare("SELECT id,name,email,message,created_at FROM messages ORDER BY created_at DESC")
    .all() as { id: string; name: string; email: string; message: string; created_at: string }[];
}
export function deleteMessage(id: string) {
  return database().prepare("DELETE FROM messages WHERE id=?").run(id).changes;
}