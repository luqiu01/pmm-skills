#!/usr/bin/env node
// Runs each skill's eval cases against Claude and checks the replies.
// Usage: ANTHROPIC_API_KEY=... node scripts/run-evals.mjs [skill ...] [--save]
// --save writes each reply to evals/results/<skill>-<n>.md so you can read them.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { ROOT, loadSkills } from "./skills.mjs";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
const norm = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();

/** Every blockquoted "quote" in the reply must appear word for word in the prompt (unless marked as a paraphrase). */
export function quotesFromPrompt(reply, prompt) {
  const bad = [];
  const p = norm(prompt);
  for (const line of reply.split("\n")) {
    if (!/^\s*>/.test(line) || /paraphrase/i.test(line)) continue;
    for (const m of line.matchAll(/[“"]([^”"]{8,})[”"]/g)) {
      const q = norm(m[1]).replace(/^\.\.\.|\.\.\.$|^…|…$/g, "").trim();
      const parts = q.split(/\s*(?:\.\.\.|…|\[\.\.\.\])\s*/).filter(Boolean);
      if (!parts.every((part) => p.includes(part))) bad.push(m[1]);
    }
  }
  return bad;
}

/** Apply a case's checks to a reply. Returns a list of failure messages. */
export function checkReply(c, reply) {
  const fails = [];
  for (const re of c.must || []) if (!toRe(re).test(reply)) fails.push(`missing /${re}/`);
  for (const re of c.must_not || []) { const m = toRe(re).exec(reply); if (m) fails.push(`should not contain /${re}/ (found "${m[0]}")`); }
  if (!c.prompt.includes("—") && reply.includes("—")) fails.push("uses an em dash");
  if ((c.checks || []).includes("quotes_from_prompt")) for (const q of quotesFromPrompt(reply, c.prompt)) fails.push(`quote not in sources: "${q.slice(0, 80)}"`);
  return fails;
}

function toRe(s) {
  const flags = s.startsWith("(?i)") ? "i" : "";
  return new RegExp(flags ? s.slice(4) : s, flags);
}

async function ask(system, prompt) {
  const r = await fetch((process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com") + "/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: 6000, system, messages: [{ role: "user", content: prompt }] }),
  });
  if (!r.ok) throw new Error(`Claude API ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const data = await r.json();
  return data.content.filter((x) => x.type === "text").map((x) => x.text).join("");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (!process.env.ANTHROPIC_API_KEY) { console.error("Set ANTHROPIC_API_KEY to run evals."); process.exit(1); }
  const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const save = process.argv.includes("--save");
  const skills = (await loadSkills()).filter((s) => !only.length || only.includes(s.dir));
  let passed = 0, failed = 0;
  for (const s of skills) {
    const cases = JSON.parse(await readFile(join(ROOT, "evals", `${s.dir}.json`), "utf8"));
    const system = `You have this skill loaded. Follow it.\n\n${s.body}`;
    for (const [i, c] of cases.entries()) {
      const reply = await ask(system, c.prompt);
      if (save) { await mkdir(join(ROOT, "evals", "results"), { recursive: true }); await writeFile(join(ROOT, "evals", "results", `${s.dir}-${i + 1}.md`), reply); }
      const fails = checkReply(c, reply);
      if (fails.length) { failed++; console.log(`✗ ${s.dir}: ${c.name}`); for (const f of fails) console.log(`    ${f}`); }
      else { passed++; console.log(`✓ ${s.dir}: ${c.name}`); }
    }
  }
  console.log(`\n${passed} passed, ${failed} failed (model: ${MODEL})`);
  process.exit(failed ? 1 : 0);
}
