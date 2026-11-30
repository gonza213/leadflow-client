---
title: Seguridad en LeadDistro — 2FA, verificación de email y API key para tu webhook
description: Cómo LeadDistro protege tu cuenta y tu flujo de leads — verificación en dos pasos, emails confirmados, una API key opcional para el webhook y dominios permitidos para tu formulario.
keywords: verificación en dos pasos, 2fa crm, api key webhook, webhook seguro leads, seguridad cuenta saas
---
Tus leads son tus ventas. Esto es lo que hace LeadDistro para cuidar tu cuenta y tu flujo de leads, y lo que podés activar en un par de minutos.

## Verificación de email

Las cuentas nuevas tienen que confirmar su email antes de ingresar. El enlace vence a las 24 horas y podés pedir uno nuevo desde la pantalla de login. Así se evitan registros falsos y los cambios de contraseña le llegan al dueño real.

## Verificación en dos pasos (2FA)

Además de tu contraseña, LeadDistro puede pedirte un código de 6 dígitos de una app como Google Authenticator, Authy o 1Password.

1. Abrí la configuración de seguridad y elegí **Activar**.
2. Escaneá el código QR con tu app (o escribí la clave a mano).
3. Ingresá el código para confirmar.
4. **Guardá tus códigos de respaldo** en un lugar seguro. Cada uno sirve una vez si perdés el teléfono.

Podés regenerar los códigos de respaldo o desactivar el 2FA cuando quieras.

> Si manejás varias empresas o tu equipo comparte una computadora, activá el 2FA. Es el paso que más protege tu cuenta.

## API key para tu webhook (opcional)

La URL de tu webhook funciona con o sin clave. Para más seguridad, usá la **URL con la API key** o mandá la clave en el header `X-API-Key`. Con la clave, nadie puede enviarte leads aunque conozca tu URL.

Si regenerás la clave, la anterior deja de funcionar al instante — actualizá la URL en tu CRM. Las integraciones que usan la URL sin clave siguen funcionando.

## Sitios permitidos para tu formulario

El formulario web se puede limitar a hasta 10 dominios, y se rechazan los envíos desde cualquier otro sitio. También podés regenerar la clave del formulario si necesitás cortar una copia vieja.

## Roles: cada uno ve solo lo que necesita

- **Managers** configuran equipos, vendedores, integraciones y usuarios.
- **Supervisores** ven y editan leads pero no pueden crear, borrar ni tocar la configuración.
- **Vendedores** ven solo sus propios leads.

Junto con el límite de intentos de ingreso, estos controles mantienen el acceso cerrado sin frenar a tu equipo.
