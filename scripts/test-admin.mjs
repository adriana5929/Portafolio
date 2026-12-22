import sharp from "sharp";
import { spawn } from "node:child_process";
import { randomBytes, scryptSync } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import assert from "node:assert/strict";

const dir = mkdtempSync(path.join(tmpdir(), "portfolio-test-"));
const password = randomBytes(24).toString("hex");
const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
const origin = "http://localhost:3131";
const env = { ...process.env, PORTFOLIO_ORIGIN: origin, PORTFOLIO_DB_PATH: path.join(dir, "test.sqlite"),
  ADMIN_PASSWORD_HASH: `scrypt:${salt.toString("hex")}:${hash.toString("hex")}` };
let server;
async function start() {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--port", "3131"], { env, stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (server.exitCode !== null) throw new Error("El servidor de prueba terminó.");
    try { if ((await fetch(origin)).ok) return; } catch {}
  }
  throw new Error("Servidor de prueba no disponible.");
}
async function stop() {
  if (!server || server.exitCode !== null) return;
  const ended = new Promise((resolve) => server.once("exit", resolve));
  server.kill();
  await ended;
  server = undefined;
}
let cookie = "";
async function call(route, method = "GET", body, authenticated = true) {
  return fetch(origin + route, { method, redirect: "manual", headers: {
    ...(method !== "GET" ? { Origin: origin } : {}),
    ...(authenticated && cookie ? { Cookie: cookie } : {}),
    ...(body && !(body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
  }, body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined });
}
try {
  await start();
  for (const route of ["/", "/proyectos", "/laboratorio", "/publicaciones", "/admin", "/proyectos/solieduc", "/sobre-mi", "/formacion", "/habilidades", "/contacto", "/terminal"]) {
    const page = await call(route, "GET", undefined, false);
    assert.equal(page.status, 200, route);
    assert.equal(page.headers.get("x-content-type-options"), "nosniff");
    const html = await page.text();
    assert.match(html, /<main[ >]/, route);
    assert.match(html, /<h1[ >]/, route);
    assert.match(html, /<html[^>]*lang="es"/, route);
  }
  assert.equal((await call("/proyectos/no-existe")).status, 404);
  assert.equal((await call("/sitemap.xml")).status, 200);
  assert.match(await (await call("/robots.txt")).text(), /Disallow: \/admin/);
  assert.equal((await call("/api/admin/content/projects")).status, 401);
  assert.equal((await call("/api/auth/login", "POST", { password: "incorrecta" })).status, 401);
  let response = await call("/api/auth/login", "POST", { password });
  assert.equal(response.status, 200);
  cookie = response.headers.get("set-cookie").split(";")[0];
  assert.match(response.headers.get("set-cookie"), /HttpOnly/i);
  response = await fetch(origin + "/api/admin/content/projects", { method: "PUT", headers: { Cookie: cookie, Origin: "https://example.com", "Content-Type": "application/json" }, body: "{}" });
  assert.equal(response.status, 403);
  response = await call("/api/admin/content/projects", "PUT", { id: "invalid", create: true, publish: true, content: { title: "" } });
  assert.equal(response.status, 400);
  const form = new FormData();
  form.set("file", new Blob([await sharp({ create: { width: 2, height: 2, channels: 3, background: "#10b981" } }).png().toBuffer()], { type: "image/png" }), "test.png");
  response = await call("/api/admin/upload", "POST", form);
  assert.equal(response.status, 200);
  const uploaded = await response.json();
  assert.equal(uploaded.mime, "image/webp");
  const asset = uploaded.path;
  assert.equal((await call(asset, "GET", undefined, false)).status, 404);
  const project = { slug: "prueba-persistencia", title: "Prueba de persistencia", featured: false,
    diagramNodes: ["Nodo A", "Nodo B"], diagramEdges: ["1 -> 2"], algorithmSteps: ["Paso uno", "Paso dos"], english: { title: "Persistence test" },
    technologies: ["Prueba"], media: [{ type: "image", src: asset, alt: "Imagen de prueba" }] };
  const save = (publish, create) => call("/api/admin/content/projects", "PUT", { id: project.slug, content: project, publish, create });
  assert.equal((await save(false, true)).status, 200);
  assert.equal((await call("/proyectos/" + project.slug, "GET", undefined, false)).status, 404);
  assert.equal((await call("/admin/vista-previa/projects/" + project.slug)).status, 200);
  assert.notEqual((await call("/admin/vista-previa/projects/" + project.slug, "GET", undefined, false)).status, 200);
  assert.equal((await save(true, false)).status, 200);
  assert.equal((await call("/proyectos/" + project.slug, "GET", undefined, false)).status, 200);
  assert.equal((await call(asset, "GET", undefined, false)).status, 200);
  project.title = "Cambio en borrador";
  assert.equal((await save(false, false)).status, 200);
  assert.match(await (await call("/proyectos/" + project.slug)).text(), /Prueba de persistencia/);
  const invalidDiagram = { ...project, diagramEdges: ["1 -> 9"] };
  assert.equal((await call("/api/admin/content/projects", "PUT", { id: project.slug, content: invalidDiagram, publish: false, create: false })).status, 400);
  const page = await (await call("/proyectos/" + project.slug)).text();
  assert.match(page, /Nodo A/);
  assert.match(page, /Paso uno/);
  const english = await fetch(origin + "/proyectos/" + project.slug, { headers: { Cookie: "portfolio-locale=en" } });
  assert.match(await english.text(), /Persistence test/);
  const lab = { slug: "laboratorio-prueba", title: "Laboratorio de prueba", category: "Experimento", summary: "Resumen", body: "Documentación", media: [], english: { title: "Lab test" } };
  assert.equal((await call("/api/admin/content/lab", "PUT", { id: lab.slug, content: lab, publish: false, create: true })).status, 200);
  assert.equal((await call("/laboratorio/" + lab.slug)).status, 404);
  assert.equal((await call("/api/admin/content/lab", "PUT", { id: lab.slug, content: lab, publish: true, create: false })).status, 200);
  assert.equal((await call("/laboratorio/" + lab.slug)).status, 200);
  assert.match(await (await fetch(origin + "/laboratorio", { headers: { Cookie: "portfolio-locale=en" } })).text(), /Lab test/);
  assert.equal((await call("/api/admin/github", "POST", { url: "https://example.com/a/b" })).status, 400);
  assert.equal((await call("/api/admin/github", "POST", { url: "https://github.com/octocat/Hello-World" }, false)).status, 401);
  if (process.env.TEST_GITHUB_URL) {
    const verified = await call("/api/admin/github", "POST", { url: process.env.TEST_GITHUB_URL });
    assert.equal(verified.status, 200, "GitHub no pudo verificar el repositorio solicitado.");
    const metadata = await verified.json();
    assert.ok(metadata.name && metadata.checkedAt);
  }
  const profileRows = await (await call("/api/admin/content/profile")).json();
  const profile = profileRows[0].draft;
  profile.about = "Perfil de prueba persistente";
  assert.equal((await call("/api/admin/content/profile", "PUT", { id: "main", content: profile, publish: true, create: false })).status, 200);
  assert.match(await (await call("/")).text(), /Perfil de prueba persistente/);
  const publication = { english: { title: "Learning test" }, slug: "publicacion-prueba", title: "Publicación de prueba", summary: "Resumen", body: "Contenido" };
  assert.equal((await call("/api/admin/content/publications", "PUT", { id: publication.slug, content: publication, publish: true, create: true })).status, 200);
  assert.equal((await call("/publicaciones/" + publication.slug)).status, 200);
  assert.match(await (await fetch(origin + "/publicaciones/" + publication.slug, { headers: { Cookie: "portfolio-locale=en" } })).text(), /Learning test/);
  assert.equal((await call("/api/contacto", "POST", { name: "Prueba", email: "incorrecto", message: "Hola" }, false)).status, 400);
  assert.equal((await fetch(origin + "/api/contacto", { method: "POST", headers: { Origin: "https://example.com" }, body: "{}" })).status, 403);
  assert.equal((await call("/api/contacto", "POST", { name: "Prueba", email: "test@example.com", message: "Mensaje privado de prueba" }, false)).status, 200);
  assert.notEqual((await call("/admin/mensajes", "GET", undefined, false)).status, 200);
  assert.match(await (await call("/admin/mensajes")).text(), /Mensaje privado de prueba/);
  assert.equal((await call("/api/admin/mensajes?id=invalid", "DELETE", undefined, false)).status, 401);
  await stop();
  await start();
  assert.equal((await call("/laboratorio/" + lab.slug)).status, 200);
  assert.match(await (await call("/proyectos/" + project.slug)).text(), /Prueba de persistencia/);
  assert.match(await (await call("/")).text(), /Perfil de prueba persistente/);
  assert.equal((await call(asset, "GET", undefined, false)).status, 200);
  assert.equal((await call("/api/admin/content/projects?id=" + project.slug, "DELETE")).status, 200);
  assert.equal((await call("/proyectos/" + project.slug)).status, 404);
  assert.equal((await call(asset, "GET", undefined, false)).status, 404);
  assert.equal((await call("/api/auth/logout", "POST")).status, 200);
  assert.equal((await call("/api/admin/content/profile")).status, 401);
  console.log("Correcto: autenticación, autorización, CSRF, validación, archivos, borradores, publicación, perfil, persistencia y cierre de sesión.");
} finally {
  await stop();
  if (path.dirname(dir) === tmpdir() && path.basename(dir).startsWith("portfolio-test-")) rmSync(dir, { recursive: true, force: true });
}