# grok-bot-ai-agency

A template and playbook for running a small **"AI agency" as a team of Grok Bot agents**: one main bot that dispatches work, specialist bots that prepare drafts, and a human owner who approves everything that goes public or to a client.

_UA: шаблон для ШІ-агенції на Grok Bot: головний бот-диспетчер, спеціалізовані боти-виконавці й власник, який затверджує все, що виходить назовні._

## Why

This is how I run my own one-person agency: a team of about 15 specialized Grok Bot agents coordinated by one main bot. The repo contains the generic structure, not my private prompts, so you can copy the idea and adapt it to your own business.

What it is **not**: a framework or a library. It is a set of role templates, handoff rules and safety rules written as plain Markdown that you paste into Grok Bot agents.

## Concept

1. **One owner, one entry point.** The owner talks to the main bot only (chat or Telegram).
2. **Specialists with narrow roles.** Each bot has a role, defined inputs and outputs, and known handoffs.
3. **Drafts, not actions.** Specialists produce drafts. Publishing, sending to clients, payments and form submissions need the owner's explicit OK on the exact content.
4. **Safety first.** No secrets in prompts or notes, untrusted content never gives orders, security emails are never opened by bots.
5. **Weekly review.** Once a week the main bot reports what was done and what is stuck.

## Architecture

```mermaid
flowchart LR
    O[Owner] -->|message| T[Telegram bot]
    T -->|webhook| M[Make scenario]
    M -->|HTTP POST| B[Main bot<br/>dispatcher]
    B -->|brief| S1[Copywriter]
    B -->|brief| S2[SEO / GEO]
    B -->|brief| S3[Email marketer]
    B -->|brief| S4[Web developer]
    B -->|brief| S5[Other specialists]
    S1 & S2 & S3 & S4 & S5 -->|draft| D[(Drafts)]
    D --> B
    B -->|summary + draft| A{Owner approval}
    A -->|explicit OK| P[Publish / send]
    A -->|changes| B
    O -.->|decision| A
```

The Telegram -> Make -> Grok Bot part is documented step by step in [telegram-make-grok-dispatcher](https://github.com/Cobra7777777/telegram-make-grok-dispatcher).

## Roles

| File | Role |
|---|---|
| [roles/00-main-dispatcher.md](roles/00-main-dispatcher.md) | Main dispatcher |
| [roles/01-copywriter.md](roles/01-copywriter.md) | Copywriter |
| [roles/02-seo-geo.md](roles/02-seo-geo.md) | SEO / GEO |
| [roles/03-email-marketer.md](roles/03-email-marketer.md) | Email marketer |
| [roles/04-web-developer.md](roles/04-web-developer.md) | Web developer |
| [roles/05-integrator.md](roles/05-integrator.md) | Integrator |
| [roles/06-designer.md](roles/06-designer.md) | Designer |
| [roles/07-video-scriptwriter.md](roles/07-video-scriptwriter.md) | Video scriptwriter |
| [roles/08-video-editor.md](roles/08-video-editor.md) | Video editor |
| [roles/09-reporting.md](roles/09-reporting.md) | Reporting analyst |
| [roles/10-bookkeeping-assistant.md](roles/10-bookkeeping-assistant.md) | Bookkeeping assistant |
| [roles/11-x-outreach.md](roles/11-x-outreach.md) | X outreach |
| [roles/12-freelance-bids-assistant.md](roles/12-freelance-bids-assistant.md) | Freelance bids assistant |

Each role file has: role, inputs, outputs, handoffs, guardrails and a copy-paste system prompt template. In a real team you can run several bots per role (for example one X bot per language) or merge roles while the volume is small.

## Docs

- [docs/safety-rules.md](docs/safety-rules.md) - approval gates, secrets, security emails, untrusted content
- [docs/weekly-review.md](docs/weekly-review.md) - a weekly "what was done / what is stuck" routine

## How to start

1. Create the main bot and paste `roles/00-main-dispatcher.md` into its instructions.
2. Create one or two specialists you actually need first (for example copywriter and reporting).
3. Replace `<OWNER_NAME>`, `<OWNER_LANGUAGE>`, `<LANGUAGES>` in the prompts.
4. Read `docs/safety-rules.md` and copy the rules you agree with into every bot.
5. Optional: set up the Telegram dispatcher and the weekly review.

## Status and honesty

The setup described here is in daily use by its author. This repo makes no claims about revenue, client counts or guaranteed results. Test with low-risk tasks first.

## License

MIT
