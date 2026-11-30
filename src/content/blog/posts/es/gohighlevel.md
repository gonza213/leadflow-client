---
title: Cómo distribuir leads automáticamente en GoHighLevel
description: Configurá la distribución automática de leads en GoHighLevel con un webhook — límites por vendedor, equipos por porcentaje y vendedores de respaldo, para una cuenta o muchas subcuentas.
keywords: distribución de leads gohighlevel, round robin ghl, asignar leads automáticamente gohighlevel, webhook ghl, subcuentas gohighlevel agencia
---
GoHighLevel es la plataforma preferida de las agencias, pero su asignación nativa es básica. Si asignás leads a mano o dependés de un round robin simple, estás perdiendo velocidad y equidad. Así se automatiza bien.

## Por qué automatizar la asignación en GoHighLevel

Cuando los leads se asignan a mano:

- Los que llegan de noche o el fin de semana esperan horas
- Algunos vendedores reciben más de lo que pueden atender y otros esperan
- Nadie sabe quién recibió qué hasta que es tarde
- Los managers pierden tiempo repartiendo en vez de entrenar

## Cómo funciona con LeadDistro

1. **Entra un contacto nuevo a GoHighLevel** — de un formulario de Meta, un funnel o cualquier fuente.
2. **Tu workflow se lo manda a LeadDistro** con una acción de webhook.
3. **LeadDistro elige al vendedor** según equipos por porcentaje, límites diarios y semanales y capacidad disponible.
4. **GoHighLevel recibe el vendedor asignado** y tu workflow asigna el contacto y envía la notificación.

## Configuración paso a paso

1. Creá tu cuenta en LeadDistro y cargá tus vendedores y sus límites.
2. Copiá la URL del webhook desde **Integraciones** (si querés, la URL con API key).
3. En GoHighLevel, abrí **Automation → Workflows** y creá un workflow con el disparador "Contact Created" (o el envío de tu formulario).
4. Agregá una acción **Webhook** apuntando a tu URL de LeadDistro.
5. Usá la respuesta para asignar el dueño del contacto y avisar al vendedor.
6. Mandá un contacto de prueba y revisalo en tu dashboard de LeadDistro.

## Para agencias con muchas subcuentas

Cada empresa en LeadDistro corresponde a su propia subcuenta, y las manejás todas desde un portal con **empresas ilimitadas en una sola suscripción**. Hay dos funciones pensadas para agencias:

- **[Campaña única](/blog/single-campaign)**: una campaña de Facebook cuyos leads se reparten entre subcuentas según su peso.
- **[Gift card de leads](/blog/lead-gift-card)**: tus clientes pagan los leads por adelantado y la entrega se frena con saldo en cero.

> Conexión de GHL para la campaña única: en cada subcuenta andá a Settings → Private Integrations y creá un token con permisos de lectura y escritura de contactos.

## El resultado

Cada lead de GoHighLevel asignado en menos de un segundo a alguien que puede llamarlo — con cero leads perdidos.
