---
stepsCompleted: [step-01-init, step-02-discovery, step-02b-vision, step-02c-executive-summary, step-03-success, step-04-journeys, step-05-domain, step-06-innovation, step-07-project-type, step-08-scoping, step-09-functional, step-10-nonfunctional, step-11-polish]
inputDocuments: [product-brief-danang-nomad-pal-2026-03-03.md]
workflowType: 'prd'
briefCount: 1
researchCount: 0
brainstormingCount: 0
projectDocsCount: 0
classification:
  projectType: Conversational AI bot (Telegram-native)
  domain: Travel & Hospitality / Nomad Lifestyle Services
  complexity: Medium-High
  projectContext: greenfield
---

# Product Requirements Document - danang-nomad-pal

**Author:** Thevinhnguyen
**Date:** 2026-03-03

## Executive Summary

Da Nang Nomad Pal is a Clawdbot-powered Telegram bot that serves as the verified, trusted companion for digital nomads arriving in Da Nang, Vietnam. It eliminates the fragmented, unverified research process — replacing it with instant, curated intelligence backed by a network of trusted local partners. Target users: first-time visitors (short stays, 2–3 months) and long-haulers (6–12 month relocations), with Da Nang expats as secondary connectors.

Core problem solved: nomads cannot trust the information they find online — it requires manual cross-referencing across forums, chatbots, and travel sites, none of which guarantee accuracy or availability. Da Nang Nomad Pal solves this at the platform level: every recommendation is pre-verified through a partner network, so users act — not verify.

Primary interaction: Telegram chat session with Clawdbot. Domains covered: accommodation near amenities, visa & legal guidance (including 90-day+ pathways), amenities discovery, community & events, and local tourism & cultural sites.

### What Makes This Special

Unlike generic travel chatbots or aggregator sites, Da Nang Nomad Pal operates as a **curated verified intermediary**, not a search engine. The key insight: the nomad's pain is not lack of information — it is lack of trustworthy, immediately actionable information. Every Clawdbot response is backed by a verified local partner, removing the verification burden from the user entirely. Leverages Clawdbot's existing social recognition for immediate brand credibility on launch.


## Success Criteria

### User Success
- User receives a verified, actionable recommendation within their first 10 Telegram prompts
- Nomad returns to Clawdbot daily throughout their Da Nang stay (DAU during stay = primary signal)
- User completes a core task (books accommodation, contacts visa advisor, finds amenity) in a single Telegram session without needing external verification
- User reports feeling "oriented and confident" in Da Nang within first 24 hours of use

### Business Success
- 20%+ Month-over-Month user growth from Month 1
- 48-hour return rate > 60% by Month 3
- Minimum 2 travel companies distributing Clawdbot to arriving tourists by Month 3
- Net Promoter Score > 50 by Month 12

### Technical Success
- Clawdbot responds to any nomad query within 5 seconds
- Partner data accuracy maintained at > 95% (verified, not stale)
- Telegram bot uptime > 99.5%
- All visa/legal information reviewed and updated monthly by verified advisors

### Measurable Outcomes

| Outcome | Target | Timeframe |
|---|---|---|
| Time-to-value (≤10 prompts) | > 80% of new users | Month 1 |
| Daily retention during stay | > 70% of active users | Month 2 |
| 48-hour return rate | > 60% | Month 3 |
| Travel company partnerships | 2+ | Month 3 |
| Verified local partners | 10–20 | Month 6 |
| NPS | > 50 | Month 12 |


## User Journeys

### Journey 1: Alex — "The First-Timer" (Primary User, Success Path)

Alex, 28, a solo freelance developer, lands at Da Nang Airport at 9pm after a 6-hour flight. He has no accommodation booked — just a Twitter thread that said Da Nang was "the best nomad city in Southeast Asia right now."

He opens Telegram and messages **@DaNangNomadPal**: "Find me a guesthouse near a co-working space tonight, under $30, walking distance to the beach."

Within seconds, Clawdbot returns 3 verified options with addresses, prices, co-working proximity, WiFi speeds, and a direct booking contact — all pre-verified partners. Alex picks one, messages the host directly, and checks in by 10pm.

The next morning he messages Clawdbot again: "Best local coffee near Toong co-working?" — another instant curated answer. By Day 3, Alex is messaging Clawdbot twice a day. By Week 2, he's asked about weekend day trips, visa extension options, and how to meet other nomads.

**Capabilities revealed:** verified accommodation search, amenities proximity matching, conversational context retention, daily re-engagement, partner contact handoff.

---

### Journey 2: Sophie — "The Long-Hauler" (Primary User, Edge Case / Legal)

Sophie, 35, a remote marketing manager, has been planning her Da Nang relocation for 3 months. Her biggest fear: overstaying her visa without meaning to.

She messages Clawdbot: "I want to stay in Da Nang for 9 months legally. What are my options?"

Clawdbot explains the e-visa structure, the 90-day limit, and the most common legal pathway for longer stays — then offers to connect her with a verified local visa advisor for a consultation. Sophie books the appointment through Clawdbot, feels reassured, and proceeds to ask about 6-month apartment rentals.

Two weeks later, she returns: "My visa advisor said the rules changed — is the info still accurate?" Clawdbot confirms the information has been reviewed this month and offers an updated summary.

**Capabilities revealed:** visa Q&A with legal accuracy, verified advisor network, periodic content refresh cycle, trust signalling (last-verified date).

---

### Journey 3: Minh — Da Nang Expat / Community Connector (Secondary User)

Minh, 34, has lived in Da Nang for 4 years. He runs a small language exchange meetup every Friday that nomads love — but discovery is always word-of-mouth and inconsistent.

Da Nang Nomad Pal partners with Minh to list his event as a verified community experience. When a nomad asks Clawdbot "How do I meet locals or other nomads?", Minh's Friday meetup appears as a curated, trusted option.

Minh gets a steady flow of engaged, quality attendees. The platform surfaces only his real-time, available events — not stale listings.

**Capabilities revealed:** partner/community event listing, real-time availability surfacing, community connection facilitation, partner onboarding workflow.

---

### Journey 4: Ops Admin — Partner Content Management (Admin/Operations)

A Da Nang Nomad Pal team member needs to onboard a new co-working space as a verified partner. They verify the partner's credentials, add them to the partner database, categorise their services (co-working, café, meeting rooms), set their location coordinates, and mark them as "active verified."

When the partner closes for a week, the admin marks them temporarily inactive — Clawdbot stops surfacing them until they re-activate.

**Capabilities revealed:** admin partner management interface, active/inactive status toggle, partner category tagging, content verification workflow.

---

### Journey Requirements Summary

| Journey | Key Capabilities |
|---|---|
| Alex — first timer | Accommodation search, amenity proximity, Telegram session, partner handoff |
| Sophie — long-hauler | Visa Q&A, legal advisor network, content freshness, trust signals |
| Minh — expat connector | Event/community listing, real-time availability, partner onboarding |
| Ops admin | Partner management, verification workflow, status controls |

---

## Domain-Specific Requirements

Given the medium-high complexity of this domain — spanning travel, legal intelligence, and real-time partner trust — the following constraints apply:

### Compliance & Regulatory
- Visa/legal information must carry a **"last verified" timestamp** — content is time-sensitive and outdated advice creates legal risk for users
- All legal guidance must be clearly labelled as **informational, not legal counsel** (disclaimer required on all visa-related responses)
- Data handling must comply with Vietnamese data protection regulations for user conversations

### Technical Constraints
- **Partner data freshness**: Listings must have an active refresh cycle — stale data erodes the core trust proposition
- **Telegram API rate limits**: Bot must handle concurrent user sessions without queuing delays
- **Conversational context**: Clawdbot must retain session context within a conversation
- **Language handling**: English primary; Vietnamese secondary for partner communication and local content

### Integration Requirements
- **Telegram Bot API** — primary interaction layer
- **Partner data store** — verified, structured database of local partners
- **Admin management interface** — partner onboarding, verification, active/inactive toggle
- **Clawdbot AI engine** — NLU and response generation

### Risk Mitigations
- **Stale visa info**: Monthly review cycle by verified legal advisors; last-updated timestamp shown in every visa response
- **Partner availability**: Admin can instantly deactivate partners; users never get a dead-end referral
- **Over-reliance**: Clear messaging that Clawdbot is a guide, not a legal or booking service

---

## Innovation & Novel Patterns

### Detected Innovation Areas
- **Verified Intermediary Model**: Da Nang Nomad Pal is the first platform to act as a pre-verified curator for nomad services rather than a search/aggregator. The trust layer is built into the platform, not delegated to the user.
- **Trust-as-a-Feature**: Positioning "zero verification burden" as the primary value proposition is novel in the travel-tech space — competitors surface options; this platform surfaces *decisions*.
- **Conversational Local Intelligence via Existing Social Platform**: Delivering hyper-local, verified intelligence through Telegram (an already-installed, trusted app in Southeast Asia) removes onboarding friction entirely.

### Market Context & Competitive Landscape
- Existing solutions (Nomad List, Google, Facebook groups) are discovery tools that require user-side verification
- No current Telegram-native bot provides *verified* city-specific nomad intelligence at this depth
- Clawdbot's existing brand recognition provides a rare cold-start advantage

### Validation Approach
- **MVP signal**: If 80%+ of users complete a core task in their first session without external search, the verified intermediary model is working
- **Trust metric**: Track how many users follow through on a Clawdbot recommendation without independently verifying it (direct partner contact rate)

### Risk Mitigation
- If partner network is too thin at launch, transparency fallback: Clawdbot escalates to on-premise team rather than hallucinating options

---

## Conversational Bot Specific Requirements

### Project-Type Overview
Da Nang Nomad Pal is a stateful, intent-driven Telegram chatbot powered by Clawdbot. It must handle natural language queries, maintain session context, route to a verified partner dataset, and surface pre-curated responses. All output is conversational — no UI screens, no navigation menus.

### Technical Architecture Considerations

- **Intent Classification**: Clawdbot classifies user intent across 5 domains (accommodation, visa/legal, amenities, community/events, tourism) and routes accordingly
- **Session Context Management**: Retain key user preferences within a Telegram session (budget, location preference, stay duration) to avoid repetitive questions
- **Fallback Handling**: When no verified partner matches a query, Clawdbot escalates seamlessly to the **on-premise support team** — a real person takes over the conversation to assist the user directly. No dead-ends, no hallucinated answers.
- **Human Handoff Protocol**: Clawdbot notifies user ("Let me connect you with our local team for this one") and routes to an on-premise team member via Telegram
- **Response Formatting**: Telegram markdown — bold, bullet points, inline links for scannable responses

### Bot Interaction Patterns

- **Quick Replies / Suggested Actions**: Present 2–3 follow-up suggestions after each response to guide exploration
- **Handoff to Partner**: When user is ready to act, surface direct contact (phone/Zalo/WhatsApp) for the verified partner
- **On-Premise Escalation**: For queries outside Clawdbot’s verified dataset, the on-premise team handles directly — maintaining the “zero dead-ends” promise
- **Re-engagement**: Optional daily "What’s on today in Da Nang?" subscription

### Implementation Considerations
- Telegram rate limit handling (30 messages/second global)
- All partner lookups hit internal verified partner store — NOT external internet
- On-premise team requires a Telegram-based triage interface to receive and respond to escalated conversations
- Admin interface: web-based partner management dashboard (separate from Telegram)

---

## Project Scoping & Phased Development

### MVP Strategy & Philosophy
**MVP Approach:** Experience MVP — prove that verified, instant, conversation-based local intelligence removes the trust friction for nomads in Da Nang.
**MVP Resource Requirements:** Small core team — Clawdbot integration engineer, local partner network lead (Da Nang-based), on-premise support operator, admin.

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- Alex (first-timer): accommodation + amenities discovery in single session
- Sophie (long-hauler): visa/legal guidance + advisor connection
- Minh (connector): event/community listing surfacing

**Must-Have Capabilities:**
- Telegram bot (Clawdbot) with intent routing across 5 domains
- Verified partner data store (accommodation, co-working, visa advisors, events, tourism)
- On-premise escalation when Clawdbot can't answer
- Admin interface for partner onboarding, verification, active/inactive toggle
- Legal disclaimer on all visa/legal responses + last-verified timestamp

### Post-MVP Features

**Phase 2 — Growth:**
- Conversation history & personalised recommendations
- Partner self-service onboarding portal
- Nomad-to-nomad community matching
- Proactive daily "What's on in Da Nang?" subscription

**Phase 3 — Expansion:**
- Multi-city network (Hội An, Nha Trang, Hà Nội)
- AI itinerary builder from single prompt
- Full relocation support package (banking, tax, long-term housing)

### Risk Mitigation Strategy

**Technical:** Clawdbot integration is the highest-risk dependency — confirm Clawdbot API capabilities before Sprint 1 begins.

**Market:** Thin partner network at launch erodes the trust proposition — secure 10+ verified partners before soft launch; on-premise team covers gaps.

**Resource:** On-premise team availability is critical for escalation — define SLA for response time (target <30 minutes during Da Nang business hours).

---

## Functional Requirements

### Conversational Intelligence (Clawdbot / Telegram)
- FR1: User can send a natural language query to the bot via Telegram and receive a response
- FR2: User can ask about accommodation and receive a list of verified options
- FR3: User can ask about visa/legal guidance and receive informational answers with a last-verified date
- FR4: User can ask about amenities (co-working, cafes, transport, hospitals, SIM cards)
- FR5: User can ask about upcoming community events and meetups
- FR6: User can ask about local tourism and cultural experiences
- FR7: Bot can retain user preferences (budget, location, stay duration) within a session
- FR8: Bot can offer 2–3 suggested follow-up actions after each response
- FR9: User can receive a direct partner contact (phone/Zalo/WhatsApp) to act immediately
- FR10: Bot can escalate a query to the on-premise team when no verified answer is available
- FR11: User receives a notification when their query is handed off to the on-premise team

### On-Premise Support
- FR12: On-premise team member can receive escalated Telegram conversations for handling
- FR13: On-premise team member can respond directly to users within an escalated conversation
- FR14: On-premise team member can mark an escalation as resolved

### Partner Data Management (Admin)
- FR15: Admin can onboard a new local partner into the verified partner data store
- FR16: Admin can categorise a partner by service type (accommodation, co-working, visa, events, tourism)
- FR17: Admin can mark a partner as active or inactive
- FR18: Admin can update partner details (contact info, location, description, availability)
- FR19: Admin can set and update the last-verified date for visa/legal content
- FR20: Admin can view a list of all partners with their current status

### Trust & Compliance
- FR21: Bot automatically appends a legal disclaimer to all visa/legal responses
- FR22: Bot displays the last-verified date on all visa/legal information
- FR23: Bot only surfaces active, verified partners in responses
- FR24: Stale or inactive partners are automatically excluded from bot responses

### Re-engagement
- FR25: User can opt in to a daily "What’s on in Da Nang?" notification
- FR26: User can opt out of daily notifications at any time

### Reporting & Analytics (Admin)
- FR27: Admin can view basic usage metrics (daily active users, session counts, top query categories)
- FR28: Admin can view escalation rate (% of queries handled by on-premise team)

---

## Non-Functional Requirements

> **Note:** NFRs are tiered. MVP-critical items must be met at launch. Post-MVP items are aspirational targets that architects should design toward but are not launch blockers.

### Performance
- NFR1 *(post-MVP target)*: Bot responds to any user query within 5 seconds under normal load
- NFR2 *(MVP-critical)*: Partner contact handoff surfaces within the same response as the recommendation
- NFR3 *(post-MVP target)*: On-premise escalation acknowledgment reaches user within 60 seconds of handoff

### Security
- NFR4 *(post-MVP target)*: All user conversation data stored encrypted at rest
- NFR5 *(MVP-critical)*: Partner contact information must not be exposed in system logs
- NFR6 *(MVP-critical)*: Admin interface must require authenticated access (login-protected)
- NFR7 *(post-MVP target)*: Platform must not retain or share user conversation data with third parties beyond Telegram platform requirements

### Scalability
- NFR8 *(post-MVP target)*: Bot supports at least 500 concurrent active Telegram sessions without performance degradation
- NFR9 *(MVP-critical)*: Partner data store supports new partner records without bot downtime
- NFR10 *(post-MVP target)*: System designed to scale to multi-city deployment without fundamental re-architecture

### Reliability
- NFR11 *(post-MVP target)*: Telegram bot uptime ≥ 99.5% measured monthly
- NFR12 *(post-MVP target)*: Partner data store has daily backup with <24h recovery point objective
- NFR13 *(MVP-critical)*: On-premise escalation routing functions even if Clawdbot’s AI engine is temporarily degraded

### Integration
- NFR14 *(MVP-critical)*: All Telegram Bot API interactions comply with Telegram’s rate limits (30 messages/second global, 1 message/second per user)
- NFR15 *(post-MVP target)*: Admin interface integrates with partner data store via documented internal API to enable future self-service partner portal
