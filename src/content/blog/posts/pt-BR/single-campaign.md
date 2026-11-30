---
title: Uma única campanha do Facebook para todas as suas empresas
description: Rode uma só campanha de leads e deixe o LeadDistro dividir cada lead entre suas empresas pelo peso, e depois entre os vendedores de cada uma. Veja como funciona.
keywords: campanha única vários clientes, dividir leads entre empresas, distribuição de leads agência, subcontas gohighlevel, campanha compartilhada
---
Agências que vendem leads para vários negócios locais costumam acabar com uma campanha por cliente: orçamento fragmentado, mais conjuntos de anúncios para acompanhar e mais workflows para manter. A **campanha única** permite rodar uma só campanha e mesmo assim entregar cada lead à empresa certa.

## Como funciona a divisão

Cada lead passa por duas decisões:

1. **Qual empresa recebe.** Cada empresa participante tem um **peso**. Se a Empresa A tem 50, a B 30 e a C 20, elas recebem mais ou menos metade, um terço e um quinto dos leads.
2. **Qual vendedor dentro da empresa.** Escolhida a empresa, o lead segue as regras dela: equipes por porcentagem, limites diários e semanais e vendedores reserva.

Depois o lead é criado na subconta do GoHighLevel daquela empresa, e cada cliente continua trabalhando no próprio CRM.

## Convive com as campanhas próprias de cada empresa

Você não precisa escolher. Uma empresa pode receber leads da própria campanha e webhook **e** participar da campanha única ao mesmo tempo. Para as empresas que não participam, nada muda.

## E quando uma empresa não pode receber leads

Uma empresa é pulada automaticamente quando:

- Não tem mais saldo de leads (se você usa o [gift card de leads](/blog/lead-gift-card))
- Não está com o CRM conectado
- Está desativada na divisão

O lead passa para a próxima empresa disponível. Se nenhuma puder recebê-lo, ele fica em espera e é distribuído sozinho assim que alguma ficar disponível — não se perde.

## Configure em 3 passos

1. **Conecte o CRM de cada empresa.** No GoHighLevel: Settings → Private Integrations → crie um token com permissões de contatos (leitura e escrita) e cole junto com o ID da conta.
2. **Escolha quem participa** e defina o peso de cada empresa.
3. **Envie os leads para a URL da campanha única.** No CRM onde cai sua campanha, adicione um webhook (POST) para essa URL.

No seu painel você vê a URL do webhook, um JSON de exemplo e os códigos de resposta, além de como os leads estão sendo divididos hoje.

> Dica: comece com pesos iguais por uma semana e depois ajuste conforme os clientes que fecham e pagam em dia.

## Para quem é

A campanha única foi pensada para agências e fornecedores de leads que anunciam para várias empresas do mesmo nicho — serviços residenciais, seguros, imobiliárias, energia solar — e querem um só orçamento, um só teste de criativos e uma entrega justa para cada cliente.
