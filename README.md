# LaunchProof Station

**Check the story. Test the evidence. Launch with confidence.**

LaunchProof Station is a public-safe Build Week productivity prototype for
builders preparing to release a project. It checks whether a project's pitch,
demo link, repository, README notes, AI contribution language, safety/privacy
boundary, and claim/evidence notes are aligned before launch.

The demo scenario is a builder preparing project materials for public
submission.

## Core flow

Project Snapshot -> Readiness Checks -> Claim/Evidence Alignment -> Risk/Gap
Flags -> LaunchProof Report -> Launch Ready

## Differentiator

LaunchProof Station should not be positioned as a generic checklist or an
official eligibility checker. The stronger claim is:

> Launch readiness through evidence alignment.

The prototype asks whether the project story, demo, README, and evidence agree
with each other before a project goes public.

## Safety and reality boundary

This prototype is intentionally public-safe:

- No accounts
- No backend
- No database
- No project storage
- No personal data collection
- Sample data only
- Not an official Build Week or eligibility checker
- Not a guarantee of winning, compliance, or launch success
- Human review recommended before public launch

## GPT-5.6 and Codex contribution

GPT-5.6 helped define and refine the product concept, readiness criteria,
claim/evidence framing, guardrail language, and submission positioning.

Codex materially helped build and polish the prototype files, interaction
logic, readiness checks, documentation, and release package.

## Run locally

Open `index.html` in a browser.

No install step is required.

## Files

- `index.html` - application shell and project intake
- `styles.css` - responsive launch desk visual system
- `app.js` - readiness checks, risk flags, score, and LaunchProof Report
- `README.md` - project overview and safety notes
- `BUILD_LOG.md` - Codex/GPT-5.6 contribution notes
- `SUBMISSION_BRIEF.md` - submission positioning
- `DEVPOST_COPY.md` - draft project story for Devpost
- `DEMO_SCRIPT.md` - under-3-minute video walkthrough script
