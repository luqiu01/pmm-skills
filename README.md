# PMM Skills

**Six product marketing skills for Claude and Claude Code: battlecards, launch briefs, positioning, win/loss synthesis, release notes and copy review.**

Built by [Lu Qiu](https://luciamakes.com), a product marketer who builds with Claude. These are the frameworks I use, written down precisely enough that a model can follow them.

## What's different about these

Most "AI for marketing" prompts produce confident copy with made-up proof. Each of these skills has rules against that:

- **No invented proof.** Customer names, numbers and quotes come from you or a public source. Anything missing is marked `[proof needed]`, never filled in.
- **Sources on competitor claims.** A battlecard line about a competitor's pricing needs a link and a date.
- **Quotes stay verbatim.** Win/loss quotes are copied exactly and tagged with an interview ID. The eval checks every quote word for word against the transcripts.
- **Honest sample sizes.** "4 of 9 lost deals", not "44% of buyers".
- **Plain writing.** No em dashes, and a banned list: leverage, seamless, robust, game-changer, unlock, empower and friends.

## The skills

| Skill | Use it when | You get |
|---|---|---|
| [`battlecard`](plugins/pmm-skills/skills/battlecard/SKILL.md) | "How do we beat X?" | One-page card: when we win, **when they win**, landmine questions, objection table, sourced pricing |
| [`launch-brief`](plugins/pmm-skills/skills/launch-brief/SKILL.md) | Planning a launch | Tier from a 5-question score, message, channels, owners, timeline, metrics with baselines |
| [`positioning`](plugins/pmm-skills/skills/positioning/SKILL.md) | "Our homepage doesn't land" | The five steps from *Obviously Awesome* (alternatives, attributes, value, best fit, category), then a messaging house and how to test it |
| [`win-loss`](plugins/pmm-skills/skills/win-loss/SKILL.md) | You have interview notes or CRM loss reasons | Themes with counts split by won and lost, verbatim quotes, rep notes labeled as secondhand, "what surprised us" |
| [`release-notes`](plugins/pmm-skills/skills/release-notes/SKILL.md) | You have a list of merged PRs | Changelog, email and in-app copy. Internal changes listed separately, unclear items flagged, nothing added |
| [`copy-review`](plugins/pmm-skills/skills/copy-review/SKILL.md) | "Does this land?" | Five-second test, top fixes as line-by-line rewrites, claims that need a source or legal review |

## Install

**Claude Code**

```
/plugin marketplace add luqiu01/pmm-skills
/plugin install pmm-skills@luqiu-pmm
```

Then ask naturally ("make a battlecard vs Acme") or call a skill directly: `/pmm-skills:battlecard`.

**Claude (web, desktop, mobile)**

Download a zip from [Releases](../../releases) (or zip one folder from `plugins/pmm-skills/skills/` yourself) and upload it to Claude as a custom skill, if your plan allows custom skills. Each skill is one self-contained `SKILL.md`.

**Anything else**

Each `SKILL.md` is plain Markdown. Paste it into a system prompt or a project's instructions.

## Example

> **You:** Make a battlecard for Prospect Brief vs Brightlead. Their homepage says "The AI sales agent that books meetings while you sleep." Reps say they're cheaper but we don't know their price. No customer proof yet.

The skill requires a *When they win* section, so the card has to admit where Brightlead fits better. Pricing must be sourced or marked not public, so it can't guess a number. Proof cells read `[proof needed]` instead of an invented customer. A *Gaps* list tells the PMM what to go find. This exact prompt is the [battlecard eval](evals/battlecard.json).

## Tests and evals

```
npm test          # structure: frontmatter, names, house rules, eval files (no network)
npm run evals     # behavior: runs each skill against Claude and checks the replies (needs ANTHROPIC_API_KEY)
npm run package   # dist/<skill>.zip for each skill
```

The evals in [`evals/`](evals/) are realistic prompts with checks, for example:

- `release-notes` gets "large imports faster" with no number, and **fails** if the output invents "3x faster". It also fails if internal chores like the lodash bump end up in customer copy, or if the security fix leaks exploit details.
- `win-loss` gets five interviews, and every blockquoted quote in the output must appear word for word in them. It fails on percentages.
- `copy-review` gets a hero with "#1" and no rankings, and must flag it for verification.

You can run them from the *Actions* tab (*Evals → Run workflow*) after adding `ANTHROPIC_API_KEY` as a repository secret. The replies are saved as a workflow artifact so you can read them, not only see pass or fail.

## Repo layout

```
.claude-plugin/marketplace.json        marketplace "luqiu-pmm"
plugins/pmm-skills/
  .claude-plugin/plugin.json
  skills/<skill>/SKILL.md
evals/<skill>.json                     eval cases
scripts/run-evals.mjs                  eval runner and checks
tests/                                 structural tests
```

## Contributing

Issues and PRs welcome, especially eval cases where a skill gets something wrong. A failing eval is the most useful bug report.

## License

MIT
