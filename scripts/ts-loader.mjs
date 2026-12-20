import { existsSync, statSync } from "node:fs";
import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), "..");

function firstFile(base) {
  for (const ext of ["", ".ts", ".tsx", ".js", ".mjs", ".json", "/index.ts", "/index.tsx"]) {
    const file = base + ext;
    if (existsSync(file) && statSync(file).isFile()) return pathToFileURL(file).href;
  }
  return null;
}

function resolved(url) {
  return { url, shortCircuit: true, importAttributes: url.endsWith(".json") ? { type: "json" } : undefined };
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier === "server-only") return resolved(pathToFileURL(`${ROOT}/scripts/empty-server-only.mjs`).href);
  if (specifier.startsWith("@/")) {
    const url = firstFile(`${ROOT}/src/${specifier.slice(2)}`);
    if (url) return resolved(url);
  }
  if (specifier.startsWith("@data/")) {
    const url = firstFile(`${ROOT}/data/${specifier.slice(6)}`);
    if (url) return resolved(url);
  }
  if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL) {
    const url = firstFile(fileURLToPath(new URL(specifier, context.parentURL)));
    if (url) return resolved(url);
  }
  const next = await nextResolve(specifier, context);
  if (next.url?.endsWith(".json") && !next.importAttributes?.type) return { ...next, importAttributes: { type: "json" } };
  return next;
}
