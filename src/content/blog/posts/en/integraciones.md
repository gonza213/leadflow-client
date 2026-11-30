---
title: Connect LeadDistro with your CRM — webhooks, supported tools and API key
description: GoHighLevel, HubSpot, monday.com, Kommo, Clientify, Make and any tool that can send a webhook. How the inbound, response and stage-change webhooks work.
keywords: crm integration lead distribution, webhook lead routing, gohighlevel integration, hubspot webhook, make zapier leads, api key webhook
---
LeadDistro doesn't replace your CRM — it powers it. It connects with any tool that can send an HTTP POST, and setup takes about five minutes with no code.

## Compatible tools

- **GoHighLevel** — optimized integration, including subaccounts
- **HubSpot**
- **monday.com**
- **Kommo**
- **Clientify**
- **Make**, Zapier, n8n and any tool that supports webhooks

## 1. Inbound webhook: send leads to LeadDistro

Each company has its own unique URL, in **Integrations**.

1. Copy your webhook URL.
2. In your CRM, create a workflow triggered by a new contact that sends a POST to that URL.
3. Include at least the name, plus email, phone and source when you have them.

LeadDistro assigns a rep instantly.

## 2. Response: tell your CRM who got the lead

LeadDistro answers with the assigned rep's data — name, the rep's ID in your CRM and team — so your workflow can assign the contact and notify the rep by SMS, email or WhatsApp.

## 3. Stage changes (optional)

Configure a second webhook to send **stage changes** from your CRM to LeadDistro. Your dashboard and [pipeline](/blog/pipeline-calendar) stay in sync with what your team does in the CRM.

## Optional API key

The webhook works with or without a key. For extra protection, use the **URL with the API key** or send it in the `X-API-Key` header. Even if someone learns your URL, they can't send you leads. More in [security](/blog/security-2fa).

## No CRM? No problem

You can also bring leads in from a [web form or a CSV](/blog/web-form-csv), or by manual entry, and work them in the built-in pipeline.

## Guides by CRM

- [Automatic lead distribution in GoHighLevel](/blog/gohighlevel)
- [Lead distribution in HubSpot](/blog/hubspot)
