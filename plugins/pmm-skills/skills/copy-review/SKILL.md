---
name: copy-review
description: Review marketing copy (homepage, landing page, ad, email, one-pager, launch post) for clarity, specificity, unsupported claims and jargon, and suggest line-by-line rewrites. Use when someone asks to review, critique, tighten or punch up marketing copy, or asks "does this land?".
---

# Copy review

Good B2B copy passes three tests. A busy reader understands what it is in five seconds; every claim is something we could prove; and it sounds like a person wrote it. This skill checks copy against those tests and suggests specific fixes, so the reviewer doesn't have to rewrite it from scratch.

## First, ask (or infer and say so)

- Who reads this, and where (homepage visitor from an ad, existing customer in email, analyst)?
- What should they do next?
- What proof do we actually have (customers we can name, numbers, reviews)?

## Checks

Go through the copy and flag each issue with the exact line it's in.

1. **The five-second test.** From the headline and subhead alone, can a stranger say what it is, who it's for, and why it's better? Write down what a stranger would guess.
2. **Vague claims.** "Faster", "easier", "powerful", "all-in-one" with nothing behind them. Ask: faster than what, by how much, for whom?
3. **Unsupported claims.** Numbers, superlatives ("the only", "#1", "best") and customer results. Each needs a source. Superlatives and comparisons with competitors can also be a legal risk; flag them for review.
4. **Jargon and filler.** leverage, seamless, robust, best-in-class, game-changer, revolutionize, unlock, empower, cutting-edge, next-generation, synergy, holistic, world-class, "solutions", "at scale" when nothing is scaled. Also em dashes used as decoration, and three-adjective lists.
5. **We vs you.** Count sentences about us ("We built...", "Our platform...") versus about the reader. Copy aimed at the reader converts better.
6. **One reader, one action.** Mixed audiences or several competing calls to action.
7. **Consistency.** Product names, capitalization, numbers that disagree across the page.

## Rules for suggestions

- **Don't add facts.** A rewrite can sharpen wording, but it can't invent a number, a customer or a feature. Where specificity needs a fact, write `[add: how much faster? source?]`.
- Keep the author's voice. Fix the line, don't replace the writer.
- Prioritize. A page with 40 notes gets ignored; lead with the five that matter most.

## Output

```markdown
## Verdict
[2 sentences: does it land, and the single biggest fix.]

## Five-second test
A stranger would think: "[guess]". [Matches / misses the intent because ...]

## Top fixes
| # | Line | Problem | Suggested rewrite |
|---|---|---|---|
(5 to 8 rows, most important first)

## Claims to verify
- "[claim]": needs [source / legal review]

## Smaller notes
- [line]: [note]
```

If the user asks for a full rewrite, do it after the review, and mark every place you needed a fact you didn't have.
