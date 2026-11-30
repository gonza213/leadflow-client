---
title: Security in LeadDistro — 2FA, email verification and an API key for your webhook
description: How LeadDistro protects your account and your lead flow — two-step verification, confirmed emails, an optional webhook API key and allowed domains for your web form.
keywords: two factor authentication, 2fa crm, webhook api key, secure lead webhook, account security saas
---
Your leads are your revenue. Here's what LeadDistro does to keep your account and your lead flow safe, and what you can turn on in a couple of minutes.

## Email verification

New accounts must confirm their email before signing in. The confirmation link expires after 24 hours, and you can request a new one from the login screen. This keeps fake signups out and makes sure password resets reach the real owner.

## Two-step verification (2FA)

Besides your password, LeadDistro can ask for a 6-digit code from an authenticator app such as Google Authenticator, Authy or 1Password.

1. Open your security settings and choose **Turn on**.
2. Scan the QR code with your app (or type the key manually).
3. Enter the code to confirm.
4. **Save your backup codes** somewhere safe. Each one works once if you lose your phone.

You can regenerate backup codes or turn 2FA off at any time.

> If you manage several companies or your team shares a laptop, turn 2FA on. It's the single biggest step you can take.

## API key for your webhook (optional)

Your webhook URL works with or without a key. For extra security, use the **URL with the API key**, or send the key in the `X-API-Key` header. With the key, nobody can send you leads even if they somehow learn your URL.

If you regenerate the key, the old one stops working immediately — update the URL in your CRM. Integrations that use the URL without a key keep working.

## Allowed websites for your form

The web form can be limited to up to 10 domains, so submissions from any other site are rejected. You can also regenerate the form key if you ever need to cut off an old copy.

## Roles: everyone sees only what they need

- **Managers** configure teams, sellers, integrations and users.
- **Viewers** see and edit leads but can't create, delete or change settings.
- **Sales reps** only see their own leads.

Combined with limits on login attempts, these controls keep access tight without slowing your team down.
