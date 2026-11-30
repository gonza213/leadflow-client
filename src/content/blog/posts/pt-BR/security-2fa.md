---
title: Segurança no LeadDistro — 2FA, verificação de e-mail e API key para o seu webhook
description: Como o LeadDistro protege sua conta e seu fluxo de leads — verificação em duas etapas, e-mails confirmados, uma API key opcional para o webhook e domínios permitidos para o formulário.
keywords: verificação em duas etapas, 2fa crm, api key webhook, webhook seguro leads, segurança conta saas
---
Seus leads são suas vendas. Veja o que o LeadDistro faz para proteger sua conta e seu fluxo de leads, e o que você pode ativar em poucos minutos.

## Verificação de e-mail

Contas novas precisam confirmar o e-mail antes de entrar. O link expira em 24 horas e você pode pedir outro na tela de login. Isso evita cadastros falsos e garante que as redefinições de senha cheguem ao dono real.

## Verificação em duas etapas (2FA)

Além da senha, o LeadDistro pode pedir um código de 6 dígitos de um app como Google Authenticator, Authy ou 1Password.

1. Abra as configurações de segurança e escolha **Ativar**.
2. Escaneie o QR code com o app (ou digite a chave manualmente).
3. Digite o código para confirmar.
4. **Guarde seus códigos de backup** em local seguro. Cada um funciona uma vez se você perder o celular.

Você pode gerar novos códigos de backup ou desativar o 2FA quando quiser.

> Se você gerencia várias empresas ou sua equipe divide um computador, ative o 2FA. É o passo que mais protege sua conta.

## API key para o seu webhook (opcional)

A URL do webhook funciona com ou sem chave. Para mais segurança, use a **URL com a API key** ou envie a chave no header `X-API-Key`. Com a chave, ninguém consegue enviar leads mesmo conhecendo sua URL.

Se você gerar uma nova chave, a anterior para de funcionar na hora — atualize a URL no seu CRM. As integrações que usam a URL sem chave continuam funcionando.

## Sites permitidos para o formulário

O formulário web pode ser limitado a até 10 domínios, e envios de qualquer outro site são rejeitados. Você também pode gerar uma nova chave do formulário se precisar cortar uma cópia antiga.

## Perfis: cada um vê só o que precisa

- **Gestores** configuram equipes, vendedores, integrações e usuários.
- **Supervisores** veem e editam leads, mas não criam, excluem nem mudam configurações.
- **Vendedores** veem só os próprios leads.

Junto com o limite de tentativas de login, esses controles mantêm o acesso fechado sem atrasar sua equipe.
