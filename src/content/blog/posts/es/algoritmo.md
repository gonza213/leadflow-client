---
title: Cómo funciona el algoritmo de distribución de LeadDistro
description: Equipos por porcentaje, el menor ratio entre carga y límite, topes diarios y semanales y vendedores de respaldo — paso a paso, cómo cada lead encuentra al vendedor correcto.
keywords: algoritmo distribución de leads, reparto de leads por porcentaje, reglas de asignación de leads, capacidad de ventas, vendedores de respaldo
---
Cada vez que entra un lead, LeadDistro toma una decisión en medio segundo: **¿quién es el mejor vendedor disponible para este lead ahora?** Así se toma esa decisión.

## Paso 1 — Elegir el equipo

Podés dividir tu fuerza de ventas en equipos y decidir qué parte de los leads recibe cada uno. Por ejemplo:

| Equipo | Porcentaje |
|---|---|
| Florida | 50% |
| Texas | 30% |
| California | 20% |

El algoritmo mantiene el reparto real cerca de esos porcentajes con el tiempo. Si tenés un solo equipo, este paso se saltea.

## Paso 2 — Elegir al vendedor con más lugar

Dentro del equipo, LeadDistro busca al vendedor con el **menor ratio entre los leads que ya recibió y su límite**. Un vendedor con 4 de 20 (20%) recibe el lead antes que uno con 6 de 10 (60%), aunque el primero haya recibido menos leads en total.

Eso lo hace justo: los que tienen más capacidad reciben más y los vendedores nuevos, con límite más bajo, no se saturan.

## Paso 3 — Respetar los límites

Cada vendedor puede tener un límite **diario** y uno **semanal**. Quien llega a cualquiera de los dos se saltea hasta el día siguiente o el próximo [período](/blog/periodo).

## Paso 4 — Respaldo cuando todos están llenos

Si todos los vendedores del equipo llegaron a su límite, el lead va a los **vendedores de respaldo** que configuraste (hasta 2). Ningún lead queda sin asignar.

## Paso 5 — Avisar y registrar

LeadDistro le responde a tu CRM con los datos del vendedor asignado para que tu workflow lo notifique, y guarda el lead con vendedor, equipo, etapa y fecha para tu dashboard.

> Opcional: el **scoring con IA** le da a cada lead un puntaje de calidad de 0 a 100 para que tus mejores leads vayan a tus mejores closers.

## ¿Por qué no round robin simple?

El round robin reparte en orden — vendedor 1, 2, 3 — sin mirar capacidad, límites ni equipos. Sirve para un equipo chico; se rompe apenas tus vendedores tienen capacidades distintas o vendés en varios mercados. Los comparamos en [round robin vs distribución inteligente](/blog/round-robin).

## Lo que conseguís

- Leads repartidos por capacidad real, no solo por turno
- Equipos que reciben exactamente la parte que decidís
- Ningún vendedor tapado mientras otro está libre
- Cero leads perdidos cuando todos están ocupados
