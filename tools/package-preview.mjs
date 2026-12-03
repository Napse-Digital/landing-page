import archiver from "archiver";
import { createWriteStream, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { once } from "node:events";

const root = process.cwd();
const destination = resolve(root, "dist/downloads/napse-design-engineering-v2.zip");
mkdirSync(dirname(destination), { recursive: true });

const output = createWriteStream(destination);
const archive = archiver("zip", { zlib: { level: 9 } });
archive.on("warning", (error) => {
  if (error.code === "ENOENT") process.stderr.write(error.message + "\\n");
  else throw error;
});
archive.on("error", (error) => { throw error; });
archive.pipe(output);

const addTree = (folder, archivePrefix) => {
  for (const item of readdirSync(folder, { withFileTypes: true })) {
    const absolute = resolve(folder, item.name);
    const rel = relative(root, absolute).split(sep).join("/");
    if (rel === "dist/downloads" || rel.startsWith("dist/downloads/")) continue;
    const archiveName = `${archivePrefix}/${relative(root, absolute).split(sep).join("/")}`;
    if (item.isDirectory()) addTree(absolute, archivePrefix);
    else if (item.isFile()) archive.file(absolute, { name: archiveName });
  }
};

for (const path of ["AGENTS.md", "README.md", "index.html", "package.json", "vite.config.js", "script.js", "src", "styles", "assets", "docs"]) {
  const absolute = resolve(root, path);
  if (!existsSync(absolute)) continue;
  if (path === "src" || path === "styles" || path === "assets" || path === "docs") addTree(absolute, "napse-homepage-v2");
  else archive.file(absolute, { name: `napse-homepage-v2/${path}` });
}
addTree(resolve(root, "dist"), "napse-homepage-v2");

const closed = once(output, "close");
await archive.finalize();
await closed;
process.stdout.write(`Created ${destination}\\n`);
