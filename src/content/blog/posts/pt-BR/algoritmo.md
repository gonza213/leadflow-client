---
title: Como funciona o algoritmo de distribuição do LeadDistro
description: Equipes por porcentagem, a menor razão entre carga e limite, tetos diários e semanais e vendedores reserva — passo a passo, como cada lead encontra o vendedor certo.
keywords: algoritmo distribuição de leads, distribuição de leads por porcentagem, regras de atribuição de leads, capacidade de vendas, vendedores reserva
---
Toda vez que chega um lead, o LeadDistro toma uma decisão em meio segundo: **quem é o melhor vendedor disponível para este lead agora?** Veja como essa decisão é tomada.

## Passo 1 — Escolher a equipe

Você pode dividir sua força de vendas em equipes e decidir qual parte dos leads cada uma recebe. Por exemplo:

| Equipe | Porcentagem |
|---|---|
| Florida | 50% |
| Texas | 30% |
| California | 20% |

O algoritmo mantém a divisão real próxima dessas porcentagens ao longo do tempo. Com uma só equipe, este passo é pulado.

## Passo 2 — Escolher o vendedor com mais espaço

Dentro da equipe, o LeadDistro procura o vendedor com a **menor razão entre os leads já recebidos e o seu limite**. Um vendedor com 4 de 20 (20%) recebe o lead antes de um com 6 de 10 (60%), mesmo que o primeiro tenha recebido menos leads no total.

Isso torna tudo justo: quem tem mais capacidade recebe mais, e vendedores novos, com limite menor, não ficam sobrecarregados.

## Passo 3 — Respeitar os limites

Cada vendedor pode ter um limite **diário** e um **semanal**. Quem atinge qualquer um deles é pulado até o dia seguinte ou o próximo [período](/blog/periodo).

## Passo 4 — Reserva quando todos estão cheios

Se todos os vendedores da equipe atingiram o limite, o lead vai para os **vendedores reserva** configurados (até 2). Nenhum lead fica sem dono.

## Passo 5 — Avisar e registrar

O LeadDistro responde ao seu CRM com os dados do vendedor atribuído para o seu workflow avisá-lo, e salva o lead com vendedor, equipe, etapa e data no dashboard.

> Opcional: o **scoring com IA** dá a cada lead uma nota de qualidade de 0 a 100, para seus melhores leads irem aos seus melhores closers.

## Por que não round robin simples?

O round robin distribui em ordem — vendedor 1, 2, 3 — sem olhar capacidade, limites ou equipes. Serve para uma equipe pequena; quebra assim que seus vendedores têm capacidades diferentes ou você vende em vários mercados. Comparamos os dois em [round robin vs distribuição inteligente](/blog/round-robin).

## O que você ganha

- Leads distribuídos pela capacidade real, não só por vez
- Equipes recebendo exatamente a parte que você decide
- Nenhum vendedor afogado enquanto outro está livre
- Zero leads perdidos quando todos estão ocupados
