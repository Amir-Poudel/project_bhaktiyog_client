import { copyFile, readdir } from "node:fs/promises";
import path from "node:path";

// Pages has no rewrites. Next exports nested segment files, but its client
// prefetches their dot-separated URLs. Keep both names in the static artifact.
if (process.env.GITHUB_PAGES === "true") {
  const root = path.resolve("out");
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;
    const relative = path.relative(root, path.join(entry.parentPath, entry.name));
    const parts = relative.split(path.sep);
    const segment = parts.findIndex(part => part.startsWith("__next."));
    if (segment < 0 || segment === parts.length - 1) continue;
    const alias = path.join(root, ...parts.slice(0, segment), parts.slice(segment).join("."));
    await copyFile(path.join(root, relative), alias);
  }
}
