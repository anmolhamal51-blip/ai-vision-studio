# AI Vision Studio — Worldwide Agent System

## Product goal
Build a human-supervised, multi-agent sales and project-intake system for AI Vision Studio. Initial market coverage is worldwide. The current repository is a static HTML/CSS/JavaScript website; this document is an implementation specification, not a claim that live agents or outbound messaging are already connected.

## Agent roles
1. **Lead Research Agent** — researches publicly available business information and records evidence, source URLs, research date, country, business category, and confidence.
2. **Website Audit Agent** — checks whether a business has a website and summarizes observable opportunities. It must distinguish verified facts from assumptions.
3. **Personalization Agent** — drafts a relevant, truthful first-contact message based on the evidence. No fabricated familiarity, fake audits, or claims that the business requested contact.
4. **Service Consultant Agent** — asks what the client needs, clarifies scope, deliverables, deadline, and budget.
5. **Pricing Agent** — prepares an itemized estimate using an owner-approved price catalogue, complexity, scope, and currency conversion data. If no approved price exists, it must mark the quote as pending human review rather than inventing a price.
6. **Coordinator Agent** — assigns tasks to the specialist agents, tracks status, merges results, and produces a concise report.
7. **Follow-up Agent** — drafts a polite follow-up only where contact is lawful and appropriate; respects opt-outs and suppression lists.

## Worldwide research rules
- Worldwide is the target market; prioritize by a configurable country/region list, service fit, and publicly evidenced need.
- Use legitimate public business sources and official websites/directories. Store source URL and the date checked for each material claim.
- Do not collect sensitive personal data, private contact details, or data behind access controls.
- Prefer official business contact channels (business email/contact form or an explicitly published business WhatsApp contact).
- Respect website terms, robots policies, rate limits, applicable privacy/marketing laws, and platform messaging rules.
- Do not scrape private profiles, bypass access controls, or send bulk unsolicited messages.
- Do not contact a prospect until a responsible adult/owner has reviewed the lead, approved the message, and confirmed a lawful contact basis. Stop immediately on opt-out or negative response.

## Messaging workflow
1. Research agent proposes a lead with evidence and a reason it may benefit from the studio's service.
2. Website audit agent creates a short, factual opportunity note.
3. Personalization agent drafts one individual message.
4. Human reviewer approves or rejects the lead and message.
5. Only an authorized, connected provider may send the approved message.
6. Record provider message ID, timestamp, status, and opt-out state. Never expose provider credentials in browser JavaScript or GitHub.

WhatsApp sending requires an approved WhatsApp Business Platform integration and its applicable permissions/templates. Email sending requires an authorized email provider and compliance with relevant anti-spam rules. A blank WhatsApp link or a mailto link is not an autonomous messaging integration.

## Pricing workflow
- Currency display: USD as the default presentation currency; show the customer's local currency only when a trusted exchange-rate source is connected.
- Maintain an owner-approved catalogue with service, base price, included deliverables, revision count, complexity modifiers, and optional add-ons.
- The agent may prepare a clearly labeled estimate, not a binding offer.
- Discounts, payment terms, final quotes, contracts, and payment collection require human approval.
- Never fabricate market rates or claim a quote is final when catalogue data is missing.

## Required backend before this can operate
- Server-side agent runtime/orchestrator and authenticated API routes.
- AI model access through a server-side gateway/provider; never put model credentials in client code.
- Persistent database for leads, research evidence, approvals, message logs, pricing catalogue, and opt-outs.
- Search/research provider with clear usage limits and source attribution.
- Authorized WhatsApp Business and email integrations.
- Authentication, role-based access, audit logs, rate limits, deletion/retention controls, and abuse prevention.
- Scheduled jobs only after the owner configures and approves them.

## Current implementation status
- Existing site: static `index.html`, `style.css`, and `script.js`.
- Existing Vision Assistant: a guided enquiry script, not an LLM-powered agent.
- No live research API, agent runtime, database, WhatsApp Business integration, email sender, pricing catalogue, or deployment is configured in this repository.
- The website must not present any of those capabilities as active until they are implemented, configured, tested, and deployed.

## Safe rollout order
1. Add an authenticated backend and database.
2. Implement enquiry intake and a human-reviewed price catalogue.
3. Implement research with source citations and a manual lead review queue.
4. Implement agent-to-agent task delegation and audit logs.
5. Add approved email/WhatsApp integrations in draft/approval mode.
6. Test with internal sample businesses; only then enable limited, reviewed outreach.
