---
name: release-notes
description: Turn engineering changes (PR titles, commit logs, Jira tickets, internal changelogs) into customer-facing release notes - a changelog entry, an email or newsletter blurb, and an in-app message. Use when someone pastes a list of changes and wants release notes, a changelog, "what's new" copy, or a product update email.
---

# Release notes

Engineers write changes as work done ("Refactor sync worker to batch writes"). Customers read them as "what's different for me?" ("Large imports finish about 3x faster"). This skill translates, without adding anything that isn't in the input.

## Steps

1. **List every input item** and sort each into:
   - **New**: something customers can do that they couldn't before.
   - **Improved**: something that works better.
   - **Fixed**: a bug customers could have noticed.
   - **Internal**: refactors, tests, dependency bumps, CI. **Leave these out** of customer copy, but list them at the end so the user can check nothing was dropped by mistake.
   - **Unclear**: you can't tell what changes for the customer. Ask about these rather than guessing.
2. **Translate each customer-facing item**: lead with the benefit or the change in behavior, then how to use it if needed. One or two sentences.
3. **Order by impact**, not by ticket number.

## Rules

- **Add nothing.** No features, numbers, plans, or availability that aren't in the input. If an item says "faster" without a number, write "faster", not "3x faster". If you think a number would help, add `[number?]` for the user to fill in.
- **Don't promise the future.** Leave out "coming soon" unless the input says it.
- **Say who gets it** if the input says (plan, platform, region, beta). If availability is unclear, flag it.
- **Security fixes**: describe the user-visible effect only. Don't include exploit details, even if the input does.
- Use the product's own names for features, exactly as written in the input.
- Write plainly. No em dashes. Avoid: leverage, seamless, robust, game-changer, revolutionize, unlock, empower, supercharge, elevate, "we're excited to announce".

## Output

Produce all three formats unless the user asks for one.

```markdown
## Changelog: [version or date]

### New
- **[Feature name].** [What you can do now.] [How, if not obvious.]

### Improved
- [Change, in customer terms.]

### Fixed
- [What was wrong, now fixed.]

---

## Email / newsletter
**Subject:** [under 7 words, specific]
[3 to 5 short paragraphs or bullets: the one or two biggest changes first, with a link placeholder for each, then "also in this release".]

---

## In-app
[Under 140 characters for the single biggest change, with a call to action.]

---

### Left out (internal)
- [item]: [why it was left out]

### Need your input
- [item]: [question]
```
