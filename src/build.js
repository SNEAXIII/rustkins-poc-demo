import { mkdir, readFile, writeFile } from "node:fs/promises";

const source = new URL("./greet.js", import.meta.url);
const outDir = new URL("../dist/", import.meta.url);
const target = new URL("greet.js", outDir);

const banner = "// Généré par npm run build. Ne pas modifier.\n";
const code = await readFile(source, "utf8");

await mkdir(outDir, { recursive: true });
await writeFile(target, banner + code);

console.log("build: dist/greet.js écrit");
