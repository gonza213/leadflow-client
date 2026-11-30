---
title: How to distribute leads automatically in GoHighLevel
description: Set up automatic lead distribution in GoHighLevel with a webhook — limits per rep, teams by percentage and fallback sellers, for one location or many subaccounts.
keywords: gohighlevel lead distribution, ghl round robin, gohighlevel assign leads automatically, ghl webhook, gohighlevel agency subaccounts
---
GoHighLevel is the go-to platform for agencies, but its built-in assignment is basic. If you assign leads by hand or rely on simple round robin, you're losing speed and fairness. Here's how to automate it properly.

## Why automate assignment in GoHighLevel

When leads are assigned manually:

- Leads that arrive at night or on weekends wait for hours
- Some reps get more than they can handle while others wait
- Nobody knows who got what until it's too late
- Managers spend time routing instead of coaching

## How it works with LeadDistro

1. **A new contact enters GoHighLevel** — from a Meta lead form, a funnel or any source.
2. **Your workflow sends it to LeadDistro** with a webhook action.
3. **LeadDistro picks the rep** using teams by percentage, daily and weekly limits and available capacity.
4. **GoHighLevel receives the assigned rep** and your workflow assigns the contact and sends the notification.

## Step-by-step setup

1. Create your LeadDistro account and add your sales reps and their limits.
2. Copy your webhook URL from **Integrations** (optionally the URL with the API key).
3. In GoHighLevel, open **Automation → Workflows** and create a workflow with the trigger "Contact Created" (or your form submission).
4. Add a **Webhook** action pointing to your LeadDistro URL.
5. Use the response to assign the contact owner and notify the rep.
6. Send a test contact and check it in your LeadDistro dashboard.

## For agencies with many subaccounts

Each company in LeadDistro maps to its own subaccount, and you manage all of them from one owner portal with **unlimited companies on one subscription**. Two features are built specifically for agencies:

- **[Single campaign](/blog/single-campaign)**: one Facebook campaign whose leads are split across subaccounts by weight.
- **[Lead gift card](/blog/lead-gift-card)**: clients prepay for leads and delivery stops at zero balance.

> GHL connection for the single campaign: in each subaccount go to Settings → Private Integrations and create a token with contacts read and write permissions.

## The result

Every GoHighLevel lead assigned in under a second to someone who can call it — with zero leads lost.
