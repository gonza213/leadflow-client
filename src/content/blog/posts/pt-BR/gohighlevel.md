---
title: Como distribuir leads automaticamente no GoHighLevel
description: Configure a distribuição automática de leads no GoHighLevel com um webhook — limites por vendedor, equipes por porcentagem e vendedores reserva, para uma conta ou muitas subcontas.
keywords: distribuição de leads gohighlevel, round robin ghl, distribuir leads automaticamente gohighlevel, webhook ghl, subcontas gohighlevel agência
---
O GoHighLevel é a plataforma preferida das agências, mas sua distribuição nativa é básica. Se você distribui leads na mão ou depende de um round robin simples, está perdendo velocidade e equilíbrio. Veja como automatizar direito.

## Por que automatizar a distribuição no GoHighLevel

Quando os leads são distribuídos na mão:

- Os que chegam à noite ou no fim de semana esperam horas
- Alguns vendedores recebem mais do que conseguem atender e outros esperam
- Ninguém sabe quem recebeu o quê até ser tarde
- Os gestores perdem tempo distribuindo em vez de treinar

## Como funciona com o LeadDistro

1. **Um novo contato entra no GoHighLevel** — de um formulário do Meta, um funil ou qualquer origem.
2. **Seu workflow envia ao LeadDistro** com uma ação de webhook.
3. **O LeadDistro escolhe o vendedor** por equipes com porcentagem, limites diários e semanais e capacidade disponível.
4. **O GoHighLevel recebe o vendedor atribuído** e seu workflow atribui o contato e envia a notificação.

## Configuração passo a passo

1. Crie sua conta no LeadDistro e cadastre seus vendedores e limites.
2. Copie a URL do webhook em **Integrações** (se quiser, a URL com API key).
3. No GoHighLevel, abra **Automation → Workflows** e crie um workflow com o gatilho "Contact Created" (ou o envio do seu formulário).
4. Adicione uma ação **Webhook** apontando para a sua URL do LeadDistro.
5. Use a resposta para atribuir o dono do contato e avisar o vendedor.
6. Envie um contato de teste e confira no dashboard do LeadDistro.

## Para agências com muitas subcontas

Cada empresa no LeadDistro corresponde à própria subconta, e você gerencia todas em um portal com **empresas ilimitadas em uma só assinatura**. Duas funções foram feitas para agências:

- **[Campanha única](/blog/single-campaign)**: uma campanha do Facebook cujos leads são divididos entre subcontas por peso.
- **[Gift card de leads](/blog/lead-gift-card)**: seus clientes pagam os leads antecipadamente e a entrega para com saldo zero.

> Conexão do GHL para a campanha única: em cada subconta vá em Settings → Private Integrations e crie um token com permissões de leitura e escrita de contatos.

## O resultado

Cada lead do GoHighLevel atribuído em menos de um segundo a alguém que pode ligar — com zero leads perdidos.
