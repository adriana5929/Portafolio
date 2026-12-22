import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";
import { database } from "@/server/database";


export const sessionCookie = "portfolio-session";
const lifetime = 8 * 60 * 60 * 1000;
const digest = (token: string) => createHash("sha256").update(token).update(process.env.ADMIN_PASSWORD_HASH ?? "").digest("hex");

export function originAllowed(request: Request) {
  const configured = process.env.PORTFOLIO_ORIGIN ?? (process.env.NODE_ENV === "production" ? "" : "http://localhost:3000");
  try {
    return Boolean(configured) && request.headers.get("origin") === new URL(configured).origin;
  } catch { return false; }
}

export function cookieSecure() {
  const origin = process.env.PORTFOLIO_ORIGIN ?? "";
  return origin.startsWith("https://") || (process.env.NODE_ENV === "production" && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
}

export function authConfigured() {
  return /^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/.test(process.env.ADMIN_PASSWORD_HASH ?? "");
}

export function loginAttemptAllowed() {
  const db = database();
  const now = Date.now();
  db.prepare(`INSERT INTO login_limits (key,attempts,reset) VALUES ('admin',1,?)
    ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN reset <= ? THEN 1 ELSE attempts+1 END,
      reset=CASE WHEN reset <= ? THEN excluded.reset ELSE reset END`).run(now + 15 * 60 * 1000, now, now);
  const row = db.prepare("SELECT attempts FROM login_limits WHERE key='admin'").get() as { attempts: number };
  return row.attempts <= 10;
}
export async function verifyPassword(password: string) {
  if (!authConfigured() || password.length > 256) return false;
  const [, salt, hex] = process.env.ADMIN_PASSWORD_HASH!.split(":");
  const key = await new Promise<Buffer>((resolve, reject) => {
    scrypt(password, Buffer.from(salt, "hex"), 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }, (error, result) => {
      if (error) reject(error); else resolve(result);
    });
  });
  return timingSafeEqual(key, Buffer.from(hex, "hex"));
}
export function createSession() {
  const token = randomBytes(32).toString("hex");
  const db = database();
  db.prepare("DELETE FROM sessions WHERE expires <= ?").run(Date.now());
  db.prepare("INSERT INTO sessions (token_hash,expires) VALUES (?,?)").run(digest(token), Date.now() + lifetime);
  db.prepare("DELETE FROM login_limits WHERE key='admin'").run();
  return token;
}
export function sessionValid(token?: string) {
  if (!authConfigured() || !token || !/^[a-f0-9]{64}$/.test(token)) return false;
  return Boolean(database().prepare("SELECT 1 FROM sessions WHERE token_hash=? AND expires>?").get(digest(token), Date.now()));
}
export async function authenticated() {
  return sessionValid((await cookies()).get(sessionCookie)?.value);
}
export function revokeSession(token?: string) {
  if (token) database().prepare("DELETE FROM sessions WHERE token_hash=?").run(digest(token));
}
export const sessionOptions = () => ({ httpOnly: true, secure: cookieSecure(), sameSite: "strict" as const, path: "/", maxAge: lifetime / 1000 });