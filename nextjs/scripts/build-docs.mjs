// Membangun website untuk GitHub Pages ke folder docs di akar repository.
// Jalankan dari folder nextjs: npm run build:docs, lalu commit dan push.
import { execSync } from "node:child_process";
import { cpSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const AWALAN = "/topenkpartyxix"; // nama repository di GitHub
const nextjs = fileURLToPath(new URL("..", import.meta.url));
const docs = fileURLToPath(new URL("../../docs", import.meta.url));

execSync("npm run build", { cwd: nextjs, stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_BASE_PATH: AWALAN } });
rmSync(docs, { recursive: true, force: true });
cpSync(`${nextjs}/out`, docs, { recursive: true });
// Tanpa berkas ini GitHub Pages mengabaikan folder _next
writeFileSync(`${docs}/.nojekyll`, "");
console.log("Selesai: hasil build ada di folder docs");
