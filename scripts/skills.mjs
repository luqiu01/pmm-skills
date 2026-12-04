// Shared helpers: find skills and parse SKILL.md frontmatter.
import { readFile, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const PLUGIN = join(ROOT, "plugins", "pmm-skills");
export const SKILLS_DIR = join(PLUGIN, "skills");

export function parseSkill(text) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  if (!m) return { meta: {}, body: text, error: "missing --- frontmatter --- block" };
  const meta = {};
  for (const line of m[1].split("\n")) {
    const kv = /^([a-zA-Z_-]+):\s*(.*)$/.exec(line);
    if (kv) meta[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return { meta, body: m[2] };
}

export async function loadSkills() {
  const names = (await readdir(SKILLS_DIR, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  return Promise.all(names.map(async (dir) => {
    const text = await readFile(join(SKILLS_DIR, dir, "SKILL.md"), "utf8");
    return { dir, text, ...parseSkill(text) };
  }));
}
