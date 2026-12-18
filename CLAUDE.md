# oa creative studio: project memory

Read this first each session. Update "State" before ending one.

## Decisions (defaults, not yet confirmed by the owner)
- Name: oa creative studio | Market: Saudi Arabia and the Gulf | Default locale: ar (en complete)
- Automation: per service, human creative-director approval on at launch
- Payment: per project first; subscriptions/credits/packages shown as "coming soon / on request" | Provider: none yet | Currency: SAR
- Visual direction: light neutral, lime rationed, olive second voice, dark mode; Readex Pro + IBM Plex Sans Arabic

## State
- Phase: 0 (public site, single-file HTML artifact)
- Artifact: https://claude.ai/artifact/7iPd2cNRrMFvWq71wyUaYv (slug 365e446f-17fc-42d9-bd5a-2f64e17ecb57)
- Done and verified: home page sections (hero request bar, Brand DNA, 9 services, steps, AI team, workspace demo, payment models, FAQ), 8-step brief with validation and local draft; screenshots 390/1440, ar/en, light/dark; no overflow, no JS errors
- Request bar uses the `sample` capability (Claude) when available, else a labelled worked example
- Briefs save to db at briefs/<visitorId>/items/<id> (owner-readable); when db is unavailable the visitor gets a copy-brief fallback
- Added after competitor research (Superside, Designity, Design Pickle): pains section, goal starters, comparison table, per-model pricing CTAs, sticky mobile CTA
- Repo: github.com/osamaatef707-dot/Creative (index.html)
- Next slice: real work samples, owner contact (WhatsApp/email), FAQ answers on ownership/revisions/refunds, then Next.js site + Phase 1 platform
- Blocked on owner: name confirmation, real portfolio pieces, contact details, prices, creative director bio

## Map
- index.html -> whole site (text in T dictionary, ar/en)
