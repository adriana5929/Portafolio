import { randomBytes, scryptSync } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";


if (!process.stdin.isTTY || !process.stdout.isTTY) {
  console.error("Ejecuta este comando en una terminal interactiva.");
  process.exit(1);
}
function readSecret(prompt) {
  return new Promise((resolve) => {
    process.stdout.write(prompt);
    const input = process.stdin;
    input.setRawMode(true);
    input.resume();
    let value = "";
    function onData(chunk) {
      for (const char of chunk.toString()) {
        if (char === "\u0003") { input.setRawMode(false); process.exit(1); }
        if (char === "\r" || char === "\n") {
          input.off("data", onData);
          input.setRawMode(false);
          input.pause();
          process.stdout.write("\n");
          resolve(value);
          return;
        }
        if (char === "\u007f" || char === "\b") value = value.slice(0, -1);
        else if (char >= " " && value.length < 256) value += char;
      }
    }
    input.on("data", onData);
  });
}
const password = await readSecret("Nueva contraseña (mínimo 14 caracteres, oculta): ");
const confirm = await readSecret("Repite la contraseña: ");
if (password.length < 14 || password !== confirm) {
  console.error("Contraseña demasiado corta o confirmación incorrecta.");
  process.exit(1);
}
const salt = randomBytes(16);
const key = scryptSync(password, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
const hash = `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
const file = ".env.local";
let env = existsSync(file) ? readFileSync(file, "utf8") : "";
env = env.replace(/^ADMIN_PASSWORD_HASH=.*(?:\r?\n|$)/gm, "").trimEnd();
writeFileSync(file, `${env}\nADMIN_PASSWORD_HASH=${hash}\n`, { mode: 0o600 });
console.log("Acceso configurado en .env.local. Reinicia el servidor.");