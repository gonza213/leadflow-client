---
title: Distribución de leads en HubSpot con LeadDistro — guía completa
description: Andá más allá de la rotación básica de HubSpot — límites diarios y semanales por vendedor, equipos por porcentaje y vendedores de respaldo, conectados con un webhook de workflow.
keywords: distribución de leads hubspot, round robin hubspot límites, rotar leads hubspot, webhook workflow hubspot, asignar leads hubspot
---
HubSpot es un gran CRM, pero su rotación de leads es básica. Si necesitás límites por vendedor, reparto entre equipos o un respaldo cuando todos están ocupados, necesitás algo encima. Ahí entra LeadDistro.

## Lo que la rotación de HubSpot no hace

- Límites diarios o semanales por vendedor
- Reparto por porcentaje exacto entre equipos
- Elegir al vendedor con más capacidad disponible
- Redirigir leads cuando todos están llenos

## HubSpot + LeadDistro

### El flujo

1. **HubSpot** crea un contacto nuevo.
2. Un **workflow** se lo envía a LeadDistro con un webhook.
3. **LeadDistro** revisa capacidad, equipos y límites.
4. **Asigna** al mejor vendedor disponible y devuelve sus datos.
5. Tu workflow define el **propietario del contacto** y avisa al vendedor.

### Configuración

1. Cargá tus vendedores y límites en LeadDistro.
2. Copiá la URL del webhook desde **Integraciones**.
3. En HubSpot, creá un workflow de contactos con la acción **Send a webhook** (POST) a esa URL.
4. Mapeá la respuesta al propietario del contacto y a tu notificación.
5. Probá con un contacto de ejemplo.

> Las acciones de webhook en los workflows de HubSpot dependen de tu plan. Si el tuyo no las incluye, podés conectarte con Make o Zapier.

## Beneficios

- **Límites personalizados**: cada vendedor con su capacidad
- **Equipos**: reparto por región, producto o idioma
- **Métricas en tiempo real** de cada asignación
- **Respaldo**: cuando todos están llenos, los leads van a los vendedores de respaldo

## Ejemplos reales

**Agencia de marketing**: cinco equipos, cada uno con un rubro distinto. Los leads se reparten por porcentaje entre equipos y de forma justa dentro de cada equipo según la capacidad.

**SaaS B2B**: las solicitudes de demo entrantes van a un equipo y los referidos de partners a otro. LeadDistro respeta las dos reglas mientras equilibra la carga.
