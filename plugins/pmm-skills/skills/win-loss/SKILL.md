---
name: win-loss
description: Synthesize win/loss interviews, sales call notes, churn surveys or CRM loss reasons into themes with verbatim quotes and counts. Use when someone shares interview transcripts or deal notes and asks why we win or lose, what buyers care about, or for a win/loss report.
---

# Win/loss synthesis

Win/loss work fails in two ways: **quotes that drift** from what buyers actually said, and **patterns found in three interviews** that get presented like a survey of three hundred. This skill guards against both.

## Input

Transcripts, notes, survey answers, or CRM exports. For each source, find or ask for:

- Outcome: won, lost, or churned. Who we lost to, if known.
- Segment and deal size, if known.
- Who was interviewed (role), and whether it was the buyer or our own rep. **Rep notes are secondhand.** Label them as such and weigh them less, because reps tend to blame price and product.

Give each source an ID (`I1`, `I2`, ...) and list them in a table before you analyze.

## Method

1. **Read every source fully before coding.** Note each reason for the decision as the buyer said it.
2. **Code reasons into themes.** A theme is a reason, not a topic: "Setup took too long for a small team", not "Onboarding".
3. **Count** how many sources mention each theme, split by won and lost. Count sources, not mentions.
4. **Pick quotes.** For each theme, one to three quotes, **copied exactly** from the source, with the source ID. Never smooth, merge or tidy a quote. If the notes are a paraphrase rather than the buyer's words, label it `(paraphrase in notes)`.
5. **Look for the surprise**: anything that contradicts what the team believes. That's usually the most valuable finding.

## Rules

- **Small samples get small claims.** With fewer than about 15 sources, say "4 of 9 lost deals mentioned..." and never "44% of buyers...". Don't extrapolate to the market.
- **Separate what buyers said from what you infer.** Recommendations go in their own section and are marked as yours.
- Name competitors only as the sources do.
- If a source contains personal information (phone numbers, emails), leave it out of the report.
- Write plainly. No em dashes.

## Output

```markdown
# Win/loss: [scope, period]
[n] sources: [x] won, [y] lost, [z] churned. [n] buyer interviews, [n] rep notes.

## Headline
[2 to 3 sentences: the main reasons we win and lose, with counts.]

## Sources
| ID | Outcome | Lost to | Segment | Interviewee | Type |

## Why we win
### [Theme] ([n] of [won total] wins)
> "[exact quote]" (I3)

## Why we lose
### [Theme] ([n] of [lost total] losses; competitor if consistent)
> "[exact quote]" (I5)

## What surprised us
[Findings that contradict team assumptions, with quotes.]

## Gaps in the data
[Segments not covered, rep-note-only themes, questions to ask next round.]

## Recommendations (our interpretation)
| Finding | Action | Owner (role) |
```
