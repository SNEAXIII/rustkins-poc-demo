import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const built = new URL("../dist/greet.js", import.meta.url);

test("le build écrit dist/greet.js avec son en-tête", async () => {
  const code = await readFile(built, "utf8");
  assert.match(code, /^\/\/ Généré par npm run build\./);
});

test("dist/greet.js exporte greet", async () => {
  const { greet } = await import(built.href);
  assert.equal(greet("Rustkins"), "Bonjour, Rustkins !");
});
