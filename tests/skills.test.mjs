import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { ROOT, PLUGIN, loadSkills, parseSkill } from "../scripts/skills.mjs";
import { checkReply, quotesFromPrompt } from "../scripts/run-evals.mjs";

const skills = await loadSkills();
const manifest = JSON.parse(await readFile(join(PLUGIN, ".claude-plugin", "plugin.json"), "utf8"));
const market = JSON.parse(await readFile(join(ROOT, ".claude-plugin", "marketplace.json"), "utf8"));

test("marketplace entry and plugin manifest agree", () => {
  assert.equal(market.plugins.length, 1);
  assert.equal(market.plugins[0].name, manifest.name);
  assert.equal(market.plugins[0].source, "./plugins/pmm-skills");
  assert.ok(market.owner?.name);
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
});

test("there are six skills", () => {
  assert.deepEqual(skills.map((s) => s.dir), ["battlecard", "copy-review", "launch-brief", "positioning", "release-notes", "win-loss"]);
});

for (const s of skills) {
  test(`${s.dir}: frontmatter is valid`, () => {
    assert.equal(s.error, undefined);
    assert.equal(s.meta.name, s.dir, "name must match the folder");
    assert.match(s.meta.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(s.meta.description && s.meta.description.length >= 80 && s.meta.description.length <= 1024, "description 80 to 1024 chars");
    assert.doesNotMatch(s.meta.description, /[<>]/);
    assert.match(s.meta.description, /Use when/, "description says when to use it");
  });

  test(`${s.dir}: body follows the house rules`, () => {
    assert.ok(s.text.split("\n").length < 500, "under 500 lines");
    assert.doesNotMatch(s.text, /—/, "no em dashes");
    assert.match(s.body, /## Output/, "has an Output section");
    assert.match(s.body, /## Rules|## Rules for/, "has rules");
    assert.match(s.body, /proof needed|Add nothing|copied exactly|Don't add facts/i, "says how to handle missing facts");
  });

  test(`${s.dir}: has eval cases`, async () => {
    const cases = JSON.parse(await readFile(join(ROOT, "evals", `${s.dir}.json`), "utf8"));
    assert.ok(cases.length >= 1);
    for (const c of cases) {
      assert.ok(c.name && c.prompt && Array.isArray(c.must));
      for (const re of [...c.must, ...(c.must_not || [])]) assert.doesNotThrow(() => new RegExp(re.replace(/^\(\?i\)/, "")));
    }
  });
}

test("parseSkill reports missing frontmatter", () => {
  assert.ok(parseSkill("# no frontmatter").error);
  assert.deepEqual(parseSkill("---\nname: x\ndescription: \"y\"\n---\nbody").meta, { name: "x", description: "y" });
});

test("eval checker: must, must_not, em dash, case-insensitive flag", () => {
  const c = { prompt: "p", must: ["(?i)tier 3"], must_not: ["\\d+%"] };
  assert.deepEqual(checkReply(c, "Tier 3 launch"), []);
  assert.equal(checkReply(c, "tier 3, up 40%").length, 1);
  assert.match(checkReply(c, "TIER 3 — big")[0], /em dash/);
  assert.match(checkReply(c, "nothing")[0], /missing/);
  assert.deepEqual(checkReply({ prompt: "Get started — free", must: [] }, "quoted — here"), []);
});

test("quote check: exact and elided quotes pass, altered quotes and smart-quote variants are handled", () => {
  const prompt = 'I1: "Honestly the thing that sold us was that every line in the brief had a source."';
  assert.deepEqual(quotesFromPrompt('> "every line in the brief had a source" (I1)', prompt), []);
  assert.deepEqual(quotesFromPrompt('> “Honestly the thing that sold us ... had a source.” (I1)', prompt), []);
  assert.deepEqual(quotesFromPrompt('> "every line in the report had a source" (I1)', prompt), ["every line in the report had a source"]);
  assert.deepEqual(quotesFromPrompt('> "they loved it so much" (paraphrase in notes)', prompt), []);
  assert.deepEqual(quotesFromPrompt('Not a blockquote "made up words here"', prompt), []);
});
