import { zipSync } from "fflate";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";

const root = process.cwd();
const destination = resolve(root, "dist/downloads/napse-design-engineering-v2.zip");
mkdirSync(dirname(destination), { recursive: true });

const files = {};
const addTree = (folder) => {
  for (const item of readdirSync(folder, { withFileTypes: true })) {
    const absolute = resolve(folder, item.name);
    const rel = relative(root, absolute).split(sep).join("/");
    if (rel === "dist/downloads" || rel.startsWith("dist/downloads/")) continue;
    if (item.isDirectory()) addTree(absolute);
    else if (item.isFile()) files[`napse-homepage-v2/${rel}`] = readFileSync(absolute);
  }
};

for (const path of ["AGENTS.md", "README.md", "index.html", "package.json", "vite.config.js", "script.js", "src", "styles", "assets", "docs"]) {
  const absolute = resolve(root, path);
  if (!existsSync(absolute)) continue;
  if (["src", "styles", "assets", "docs"].includes(path)) addTree(absolute);
  else files[`napse-homepage-v2/${path}`] = readFileSync(absolute);
}
addTree(resolve(root, "dist"));

const zipped = zipSync(files, { level: 8 });
writeFileSync(destination, zipped);
process.stdout.write(`Created ${destination} (${zipped.byteLength} bytes)\\n`);
