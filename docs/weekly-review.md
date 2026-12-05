# Weekly review

A short routine so the owner always knows what the team did and what is stuck.

## Schedule

Once a week, at a fixed time (for example Monday morning). The main bot runs it as a scheduled routine and delivers the result to the owner's chat.

## What the main bot collects

For each specialist bot, from its activity and notes of the last 7 days:

- **Done** - finished drafts and delivered results.
- **In progress** - started, not finished.
- **Stuck / blocked** - waiting for the owner, for access, for a client.
- **Decisions needed** - things only the owner can decide, each with a recommended option.
- **Risks** - anything unusual: a rejected login, an exposed secret, a rule that nearly got broken.

Only facts from the records. No invented numbers.

## Output format

```text
Weekly review: <DATE RANGE>

Done
- <bot>: <what> (<link or file>)

In progress
- <bot>: <what>, next step <what>

Stuck
- <bot>: <why>, needs <what>

Decisions needed
1. <question> - recommended: <option>

Risks
- <item or "none">
```

## Prompt template for the routine

```text
Every <WEEKDAY> at <TIME> (<TIMEZONE>) prepare the weekly review for <OWNER_NAME>.
For each bot in the team, read its recent activity and notes from the last 7 days.
Write the review in the format from docs/weekly-review.md, in <OWNER_LANGUAGE>.
Report only what the records show. Mark unknowns as [TO CONFIRM].
Do not take any action except sending the review to the owner.
```

## After the review

The owner answers the "Decisions needed" list. The main bot turns each answer into a brief for the right specialist and confirms back.
