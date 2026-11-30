---
title: Distribuição de leads no HubSpot com o LeadDistro — guia completo
description: Vá além da rotação básica do HubSpot — limites diários e semanais por vendedor, equipes por porcentagem e vendedores reserva, conectados por um webhook de workflow.
keywords: distribuição de leads hubspot, round robin hubspot limites, rotação de leads hubspot, webhook workflow hubspot, atribuir leads hubspot
---
O HubSpot é um ótimo CRM, mas sua rotação de leads é básica. Se você precisa de limites por vendedor, divisão entre equipes ou uma reserva quando todos estão ocupados, precisa de algo por cima. É aí que entra o LeadDistro.

## O que a rotação do HubSpot não faz

- Limites diários ou semanais por vendedor
- Divisão por porcentagem exata entre equipes
- Escolher o vendedor com mais capacidade disponível
- Redirecionar leads quando todos estão cheios

## HubSpot + LeadDistro

### O fluxo

1. O **HubSpot** cria um novo contato.
2. Um **workflow** envia ao LeadDistro por webhook.
3. O **LeadDistro** verifica capacidade, equipes e limites.
4. **Atribui** o melhor vendedor disponível e devolve os dados dele.
5. Seu workflow define o **proprietário do contato** e avisa o vendedor.

### Configuração

1. Cadastre seus vendedores e limites no LeadDistro.
2. Copie a URL do webhook em **Integrações**.
3. No HubSpot, crie um workflow de contatos com a ação **Send a webhook** (POST) para essa URL.
4. Mapeie a resposta para o proprietário do contato e sua notificação.
5. Teste com um contato de exemplo.

> As ações de webhook nos workflows do HubSpot dependem do seu plano. Se o seu não incluir, conecte via Make ou Zapier.

## Benefícios

- **Limites personalizados**: cada vendedor com sua capacidade
- **Equipes**: divisão por região, produto ou idioma
- **Métricas em tempo real** de cada atribuição
- **Reserva**: quando todos estão cheios, os leads vão para os vendedores reserva

## Exemplos reais

**Agência de marketing**: cinco equipes, cada uma com um nicho diferente. Os leads são divididos por porcentagem entre equipes e de forma justa dentro de cada equipe pela capacidade.

**SaaS B2B**: pedidos de demo vão para uma equipe e indicações de parceiros para outra. O LeadDistro respeita as duas regras enquanto equilibra a carga.
