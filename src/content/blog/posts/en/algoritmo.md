---
title: How LeadDistro's lead distribution algorithm works
description: Teams by percentage, the lowest load-to-limit ratio, daily and weekly caps and fallback sellers — a step-by-step look at how each lead finds the right rep.
keywords: lead distribution algorithm, weighted lead routing, lead assignment rules, sales capacity, fallback sellers
---
Every time a lead arrives, LeadDistro makes a decision in about half a second: **who is the best available rep for this lead right now?** Here's exactly how that decision is made.

## Step 1 — Pick the team

You can split your sales force into teams and decide what share of leads each one receives. For example:

| Team | Share |
|---|---|
| Florida | 50% |
| Texas | 30% |
| California | 20% |

The algorithm keeps the real distribution close to those percentages over time. If you only have one team, this step is skipped.

## Step 2 — Pick the rep with the most room

Inside the team, LeadDistro looks for the rep with the **lowest ratio between the leads they already received and their limit**. A rep with 4 of 20 (20%) gets the lead before a rep with 6 of 10 (60%), even though the first one has received fewer leads in absolute terms.

That's what makes it fair: reps with more capacity receive more, and new reps with a lower limit aren't overloaded.

## Step 3 — Respect the limits

Each rep can have a **daily** and a **weekly** limit. A rep who reaches either one is skipped until the next day or the next [period](/blog/periodo).

## Step 4 — Fallback when everyone is full

If every rep on the team has reached their limit, the lead goes to the **fallback sellers** you configured (up to 2). No lead is left unassigned.

## Step 5 — Notify and record

LeadDistro answers your CRM with the assigned rep's data so your workflow can notify them, and stores the lead with rep, team, stage and date for your dashboard.

> Optional: **AI scoring** gives each lead a 0–100 quality score so your best leads can go to your best closers.

## Why not plain round robin?

Round robin hands out leads in order — rep 1, rep 2, rep 3 — without looking at capacity, limits or teams. It works for a tiny team; it breaks as soon as your reps have different capacity or you sell in several markets. We compare both in [round robin vs smart distribution](/blog/round-robin).

## What you get

- Leads spread by real capacity, not just by turn
- Teams receiving exactly the share you decide
- No rep drowning while another sits idle
- Zero leads lost when everyone is busy
