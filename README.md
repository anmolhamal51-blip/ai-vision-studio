# AI Vision Studio

A responsive creative-studio website for AI images, videos, voice-over, editing, graphic design, and website design.

## Current status
This repository currently contains a static website. The Vision Assistant is a guided enquiry flow, not a live AI model or autonomous agent. The site is not considered deployed or connected to live outreach until a hosting provider, backend, and integrations are configured and tested.

## Worldwide agent system plan
See [AGENT_SYSTEM_SPEC.md](./AGENT_SYSTEM_SPEC.md) for the worldwide research, specialist-agent coordination, pricing, human approval, privacy, and messaging requirements.

The plan explicitly requires source-backed research, an owner-approved price catalogue, opt-out handling, and human approval before external outreach. No WhatsApp or email messages are sent by the current site.

## Owner setup still required
- Deploy the site and configure a secure server-side backend.
- Configure an AI model provider/gateway and persistent database.
- Add an approved service price catalogue.
- Connect authorized WhatsApp Business and email providers.
- Add credentials only as server-side environment variables; never commit secrets to GitHub.
