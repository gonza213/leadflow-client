---
title: Conectá LeadDistro con tu CRM — webhooks, herramientas compatibles y API key
description: GoHighLevel, HubSpot, monday.com, Kommo, Clientify, Make y cualquier herramienta que envíe un webhook. Cómo funcionan el webhook de entrada, la respuesta y el cambio de etapa.
keywords: integración crm distribución de leads, webhook leads, integración gohighlevel, webhook hubspot, leads make zapier, api key webhook
---
LeadDistro no reemplaza tu CRM: lo potencia. Se conecta con cualquier herramienta que pueda enviar un HTTP POST y se configura en unos cinco minutos, sin código.

## Herramientas compatibles

- **GoHighLevel** — integración optimizada, con subcuentas
- **HubSpot**
- **monday.com**
- **Kommo**
- **Clientify**
- **Make**, Zapier, n8n y cualquier herramienta que soporte webhooks

## 1. Webhook de entrada: mandá los leads a LeadDistro

Cada empresa tiene su propia URL única, en **Integraciones**.

1. Copiá la URL de tu webhook.
2. En tu CRM, creá un workflow que se dispare con un contacto nuevo y envíe un POST a esa URL.
3. Incluí al menos el nombre, y email, teléfono y fuente cuando los tengas.

LeadDistro asigna un vendedor al instante.

## 2. Respuesta: decile a tu CRM quién recibió el lead

LeadDistro responde con los datos del vendedor asignado — nombre, su ID en tu CRM y equipo — para que tu workflow asigne el contacto y avise al vendedor por SMS, email o WhatsApp.

## 3. Cambios de etapa (opcional)

Configurá un segundo webhook para enviar los **cambios de etapa** de tu CRM a LeadDistro. Tu dashboard y tu [pipeline](/blog/pipeline-calendar) quedan sincronizados con lo que hace tu equipo en el CRM.

## API key opcional

El webhook funciona con o sin clave. Para más protección, usá la **URL con la API key** o mandala en el header `X-API-Key`. Aunque alguien conozca tu URL, no puede enviarte leads. Más en [seguridad](/blog/security-2fa).

## ¿Sin CRM? Sin problema

También podés cargar leads desde un [formulario web o un CSV](/blog/web-form-csv), o a mano, y trabajarlos en el pipeline integrado.

## Guías por CRM

- [Distribución automática de leads en GoHighLevel](/blog/gohighlevel)
- [Distribución de leads en HubSpot](/blog/hubspot)
