---
title: One Facebook campaign for all your companies
description: Run a single lead campaign and let LeadDistro split every lead across your companies by weight, then across each company's sales reps. Here's how it works.
keywords: single campaign multiple clients, split leads between companies, agency lead distribution, gohighlevel subaccounts leads, shared campaign
---
Agencies that sell leads to several local businesses usually end up running one campaign per client. It's more budget fragmentation, more ad sets to watch and more workflows to maintain. The **single campaign** lets you run one campaign and still deliver each lead to the right company.

## How the split works

Every lead goes through two decisions:

1. **Which company gets it.** Each participating company has a **weight**. If Company A has 50, Company B 30 and Company C 20, they receive roughly half, a third and a fifth of the leads.
2. **Which rep inside that company.** Once the company is chosen, the lead follows that company's own rules: teams by percentage, daily and weekly limits and fallback sellers.

The lead is then created in that company's GoHighLevel subaccount, so each client keeps working from their own CRM.

## It works alongside each company's own campaigns

You don't have to choose. A company can receive leads from its own campaign and webhook **and** take part in the single campaign at the same time. Nothing changes for the companies that aren't participating.

## What happens when a company can't receive leads

A company is skipped automatically when it:

- Has no lead balance left (if you use the [lead gift card](/blog/lead-gift-card))
- Isn't connected to its CRM
- Is turned off in the split

The lead moves to the next available company. If no company can take it, it waits on hold and is distributed automatically as soon as one becomes available — it isn't lost.

## Set it up in 3 steps

1. **Connect each company's CRM.** In GoHighLevel: Settings → Private Integrations → create a token with contacts permissions (read and write), then paste it with the account ID.
2. **Choose who participates** and set each company's weight.
3. **Send leads to the single campaign URL.** In the CRM where your campaign lands, add a webhook (POST) to that URL.

Your dashboard shows the webhook URL, a sample JSON payload and the response codes, plus a live view of how leads are being split today.

> Tip: start with equal weights for a week, then adjust based on which clients close and pay on time.

## Who it's for

The single campaign is built for agencies and lead providers running ads for several companies in the same niche — home services, insurance, real estate, solar — who want one budget, one creative test and fair delivery to every client.
