---
title: Conecte o LeadDistro ao seu CRM — webhooks, ferramentas compatíveis e API key
description: GoHighLevel, HubSpot, monday.com, Kommo, Clientify, Make e qualquer ferramenta que envie um webhook. Como funcionam o webhook de entrada, a resposta e a mudança de etapa.
keywords: integração crm distribuição de leads, webhook leads, integração gohighlevel, webhook hubspot, leads make zapier, api key webhook
---
O LeadDistro não substitui seu CRM: ele o potencializa. Conecta-se a qualquer ferramenta que envie um HTTP POST e a configuração leva uns cinco minutos, sem código.

## Ferramentas compatíveis

- **GoHighLevel** — integração otimizada, com subcontas
- **HubSpot**
- **monday.com**
- **Kommo**
- **Clientify**
- **Make**, Zapier, n8n e qualquer ferramenta com suporte a webhooks

## 1. Webhook de entrada: envie os leads ao LeadDistro

Cada empresa tem sua própria URL única, em **Integrações**.

1. Copie a URL do seu webhook.
2. No seu CRM, crie um workflow disparado por um novo contato que envie um POST para essa URL.
3. Inclua pelo menos o nome, e e-mail, telefone e origem quando tiver.

O LeadDistro atribui um vendedor na hora.

## 2. Resposta: diga ao seu CRM quem recebeu o lead

O LeadDistro responde com os dados do vendedor atribuído — nome, o ID dele no seu CRM e a equipe — para o seu workflow atribuir o contato e avisar o vendedor por SMS, e-mail ou WhatsApp.

## 3. Mudanças de etapa (opcional)

Configure um segundo webhook para enviar as **mudanças de etapa** do seu CRM ao LeadDistro. Seu dashboard e seu [pipeline](/blog/pipeline-calendar) ficam sincronizados com o que a equipe faz no CRM.

## API key opcional

O webhook funciona com ou sem chave. Para mais proteção, use a **URL com a API key** ou envie a chave no header `X-API-Key`. Mesmo que alguém conheça sua URL, não consegue enviar leads. Mais em [segurança](/blog/security-2fa).

## Sem CRM? Sem problema

Você também pode trazer leads por um [formulário web ou CSV](/blog/web-form-csv), ou cadastrar à mão, e trabalhá-los no pipeline integrado.

## Guias por CRM

- [Distribuição automática de leads no GoHighLevel](/blog/gohighlevel)
- [Distribuição de leads no HubSpot](/blog/hubspot)
