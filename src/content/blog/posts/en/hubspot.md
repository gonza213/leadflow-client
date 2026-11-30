---
title: Lead distribution in HubSpot with LeadDistro — a complete guide
description: Go beyond HubSpot's basic rotation — daily and weekly limits per rep, teams by percentage and fallback sellers, connected through a workflow webhook.
keywords: hubspot lead distribution, hubspot round robin limits, hubspot rotate leads, hubspot webhook workflow, assign leads hubspot
---
HubSpot is a great CRM, but its lead rotation is basic. If you need limits per rep, splits between teams or a backup when everyone is busy, you need something on top. That's where LeadDistro fits.

## What HubSpot's rotation doesn't do

- Daily or weekly limits per rep
- Distribution by exact percentage between teams
- Choosing the rep with the most available capacity
- Redirecting leads when everyone is full

## HubSpot + LeadDistro

### The flow

1. **HubSpot** creates a new contact.
2. A **workflow** sends it to LeadDistro with a webhook.
3. **LeadDistro** checks capacity, teams and limits.
4. It **assigns** the best available rep and returns their data.
5. Your workflow sets the **contact owner** and notifies the rep.

### Setup

1. Add your reps and limits in LeadDistro.
2. Copy your webhook URL from **Integrations**.
3. In HubSpot, create a contact-based workflow with a **Send a webhook** action (POST) to that URL.
4. Map the response to the contact owner and your notification.
5. Test with a sample contact.

> Webhook actions in HubSpot workflows depend on your HubSpot plan. If yours doesn't include them, you can connect through Make or Zapier.

## Benefits

- **Custom limits**: each rep with their own capacity
- **Teams**: split by region, product or language
- **Real-time metrics** on every assignment
- **Fallback**: when everyone is full, leads go to backup sellers

## Real-world examples

**Marketing agency**: five teams, each handling a different vertical. Leads are split by percentage between teams, and fairly within each team by capacity.

**B2B SaaS**: inbound demo requests go to one team, partner referrals to another. LeadDistro respects both rules while balancing the workload.
