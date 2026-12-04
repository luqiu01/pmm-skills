---
name: launch-brief
description: Write a product launch brief - launch tier, audience, message, channels, timeline, owners and success metrics. Use when someone is planning a launch, a feature release, a GTM plan for something new, or asks "how big should this launch be".
---

# Launch brief

A launch brief gets everyone who touches a launch (product, sales, support, marketing, leadership) to agree on four things: **how big it is, who it is for, what we say, and how we will know it worked.** Everything else follows from those.

## Before you write

Collect, asking in **one** message for what's missing:

1. What is shipping, in a sentence a customer would understand. Link the spec or PRD if there is one.
2. Who it is for, and what they do today without it.
3. Date (or window) and whether it is firm.
4. Availability: all customers, a plan tier, beta, region?
5. Proof: beta customers, numbers, quotes. If none, say so.
6. Constraints: budget, people, things legal or leadership have said no to.

## Step 1: pick the tier

Score the launch, then pick the tier. Show the scores; the reasoning matters more than the label.

| Question | 0 | 1 | 2 |
|---|---|---|---|
| Does it change what we can say in our main pitch? | No | For one segment | Yes, for most buyers |
| Does it open a new market, buyer or price point? | No | Adjacent | Yes |
| How many existing customers does it affect? | Few | Some | Most |
| Is it a response to a competitor, or something they can't match? | Neither | Catching up | Can't match |
| Can sales sell it on its own? | No | As part of a bundle | Yes |

- **Tier 1 (7 to 10)**: company moment. Press, launch event or webinar, full sales enablement, website changes, paid support.
- **Tier 2 (4 to 6)**: announced. Blog post, email to customers and prospects, social, sales briefing, in-app.
- **Tier 3 (0 to 3)**: shipped. Changelog, in-app note, help article, a line in the monthly update.

If the user wants a bigger tier than the score says, say so once, plainly, and plan what they asked for.

## Rules

- **The message is about the customer's problem, not the feature.** Lead with what changes for them.
- **Every proof point is real** or marked `[proof needed]`. Never invent customer names, quotes, or percentages.
- **Metrics have a baseline and a date.** "Increase adoption" is not a metric. "30% of active workspaces use it by day 60 (today: 0)" is.
- **Name an owner for every line in the timeline.** A role is fine if you don't know names.
- Write plainly. No em dashes. Avoid: leverage, seamless, robust, game-changer, revolutionize, unlock, empower, cutting-edge, elevate.

## Output

```markdown
# Launch brief: [name]
Launch date: [date] ([firm / target]). Tier: [1/2/3] (score [n]/10). Owner: [name/role]. Status: [draft].

## Summary
[3 sentences: what, for whom, why now.]

## Tier score
| Question | Score | Why |
(the five rows)

## Audience
- Primary: [who], who today [current workaround].
- Secondary: [who].
- Not for: [who, so sales doesn't over-sell it].

## Message
- Headline: [under 10 words]
- Subhead: [one sentence]
- Three proof points: [each with source or proof needed]
- What it replaces or improves: [old way → new way]
- What we are NOT saying: [claims to avoid, such as overpromising roadmap]

## Availability and pricing
[Who gets it, which plans, any limits, beta or GA.]

## Channels
| Channel | What | Owner | Date |
(scaled to the tier)

## Enablement
- Sales: [talk track, demo change, FAQ]
- Support: [help article, known issues, escalation path]

## Timeline
| When | What | Owner |
(T-minus weeks to launch day to T+30)

## Success metrics
| Metric | Baseline | Target | Check on |
(3 to 5 metrics: at least one adoption, one pipeline or revenue if relevant, one quality)

## Risks
- [Risk] → [mitigation]

## Open questions
- [question] ([who decides], [by when])
```
