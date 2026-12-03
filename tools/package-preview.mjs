import archiver from "archiver";
import { createWriteStream, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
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

const sourceFiles = [
  "AGENTS.md",
  "README.md",
  "index.html",
  "package.json",
  "vite.config.js",
  "script.js",
  "src",
  "styles",
  "assets",
  "docs",
];
for (const entry of sourceFiles) {
  if (!existsSync(resolve(root, entry))) continue;
  if (entry === "assets" || entry === "src" || entry === "styles" || entry === "docs") {
    archive.directory(resolve(root, entry), `napse-homepage-v2/${entry}`);
  } else {
    archive.file(resolve(root, entry), { name: `napse-homepage-v2/${entry}` });
  }
}
archive.directory(resolve(root, "dist"), "napse-homepage-v2/dist", {
  filter: (entry) => !entry.name.startsWith("downloads/"),
});

await archive.finalize();
await once(output, "close");
process.stdout.write(`Created ${destination}\\n`);
