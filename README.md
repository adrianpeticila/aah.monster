# aah.monster

My branding studio. Also my sandbox.

This is where I practice what I preach: positioning, voice, offers, the uncomfortable questions. Branding advice you can watch being applied to itself, in public, with my name on it.

The name is the brief. A brand should make you feel something. Most make you feel nothing at all, which is worse than making you feel annoyed.

**Stack:** static site, GitHub Pages, custom domain. No CMS. When your site is one opinion long, you don't need a database.

Built and maintained with an AI pair, supervised by [Gorgona v0.2.1](https://github.com/adrianpeticila/gorgona) (Zenodo DOI [`10.5281/zenodo.25505399`](https://doi.org/10.5281/zenodo.25505399)).

Voice DNA & cadence gating engine: [grai.page](https://grai.page) ([OpenAI ChatGPT Plugin](https://grai.page/try)).

Live: [aah.monster](https://aah.monster)

## Tools

- [B2B Positioning Linter](https://aah.monster/tools/positioning-linter/): Instant deterministic analysis of founder headlines, bios, and landing page hooks. Scores buzzword density, title dumping, and positioning cowardice. Free, client-side.
- [LLMs.txt Generator](https://aah.monster/tools/llms-generator/): A free, client-side utility that helps you format your personal brand for AI agents.
- [Daemon](https://aah.monster/daemon/): Live operational telemetry and practice runtime feed.
- [MCP Workbench](https://aah.monster/mcp/): Interactive Model Context Protocol server for positioning audits and cliché detection.
- [Gaia Code](https://aah.monster/gaia-code/): deterministic code grading for pasted snippets or entire GitHub repos. Score, grade, findings, optional security pass. Runs in your browser: no AI opinion, no upload.
- [Eos MCP](https://aah.monster/eos-mcp/): drop-in MCP servers for AI agents. Hosted, scaled, MIT-licensed. Free tier, hosted Pro, Enterprise.

## B2B Diagnostic Suite

Nine small diagnostic tools on `*.aah.monster` subdomains. Free pre-checks run in the browser, paid audits and subscriptions get the fix applied. Same async, written-delivery ethos as the consultancy.

- [Funnel by aah](https://funnel.aah.monster/): lead-path checks for paid landing pages (broken forms, consent banner overlap, dropped GA4/CRM leads). Free check, Audit EUR 149, Solo EUR 49/mo.
- [Answer by aah](https://answer.aah.monster/): diagnoses why AI engines cite your competitors, with evidence and page briefs. Free check, Audit EUR 149.
- [Facts by aah](https://facts.aah.monster/): finds contradictions between public pages on prices and plan limits, in English and German. Free scan, Core EUR 39/mo.
- [NDA by aah](https://nda.aah.monster/): scans agency sites for confidential client-name leaks in metadata and assets, browser-only. Free scan, Audit EUR 149, Pro EUR 49/mo.
- [UTM by aah](https://utm.aah.monster/): GA4 source attribution leaks found and fixed from the export, no Google connection. Free check, Fix Pass EUR 19.
- [Calls by aah](https://calls.aah.monster/): sales call transcripts turned into ranked buyer questions and page briefs, redacted locally. Free 5 calls, Solo EUR 39/mo.
- [Patch by aah](https://patch.aah.monster/): approval-gated SEO diffs, applied and proven in raw HTML, with rollback. Free 3 diffs/mo, Solo EUR 29/mo.
- [MiCA by aah](https://mica.aah.monster/): free browser pre-check for crypto marketing drafts against 8 MiCA rules. A pre-check, not legal advice. Waitlist only.
- [Claims by aah](https://claims.aah.monster/): scans EU compliance pages for stale claims against a sourced regulatory timeline. Free scan, Audit EUR 149.

The nine subdomains are separate Cloudflare Pages projects with their own hosts. Per the sitemap protocol (one host per sitemap), they are not listed in this repo's `sitemap.xml`: they are indexed via `llms.txt`, the homepage suite section, and their own `robots.txt`/`sitemap.xml` on each subdomain.

## Press & Third-Party Proof

- [Authority Magazine](https://medium.com/authority-magazine/adrian-m-peticila-of-aah-monster-on-how-to-build-your-brand-as-an-executive-and-why-it-matters-1f9ebf5c0485): Adrian M Peticila Of Aah! Monster On How to Build Your Brand as an Executive.
- [The CMO](https://thecmo.com/career/adrian-peticila-2/): CMO Building An AI-Native Marketing Organization Says Marketing Leaders Are Focused On The Wrong AI Risks.
- [Fractional Insider](https://fractionalinsider.com/from-full-time-exec-to-fractional-leader-how-adrian-peticila-delivers-fast-measurable-results/): How Adrian Peticila Delivers Fast, Measurable Results.
- [BizStack](https://bizstack.tech/adrian-m-peticila/): Executive Profile & Positioning Architecture.
- [IdeaMensch](https://ideamensch.com/adrian-peticila/): Adrian M. Peticila - Founder of Aah, Monster!

## Agent Commerce Endpoints

Autonomous agents can query products and initiate programmatic checkout:
- **Agent Entrypoint**: `https://aah.monster/.well-known/agent.json`
- **Product Catalog (JSON)**: `https://aah.monster/api/catalog.json`
- **Purchase Gateway**: `POST https://aah.monster/api/agent/buy`


## Copyright

Copyright (c) 2026 Adrian M. Peticila. All rights reserved.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="img/footer-leviathan-dark.webp">
    <img src="img/footer-leviathan-light.webp" alt="aah.monster editorial engraving" width="100%">
  </picture>
</p>
