# Chrome Web Store Listing — Privacy Blur for WhatsApp Web

> Last Updated: 2026-11-30

## Store Listing

**Extension Name**
Privacy Blur for WhatsApp Web

**Short Description** (≤132 chars)
Desfoca mensagens, fotos, nomes e conversas no WhatsApp Web e revela só o que você aponta com o mouse.

**Detailed Description**
Privacy Blur for WhatsApp Web desfoca o conteúdo do WhatsApp Web para que ninguém por perto veja suas conversas, e revela apenas o item que você aponta com o mouse.

Recursos
Desfoca mensagens, fotos e vídeos, a prévia da lista de conversas, nomes e fotos de perfil.
Desfoca também o painel de dados do contato ou grupo, o visualizador de fotos e o carrossel de miniaturas.
Revela o item ao passar o mouse por cima.
Modo ultra restrito: revela somente o elemento exato sob o cursor, e o nome e a foto no topo da conversa ficam sempre desfocados.
Opção de desfocar tudo quando você sai da janela.
Ajuste a intensidade do desfoque no popup.
Atalho de teclado Alt+X para ligar ou desligar a proteção.

Como usar
1. Abra web.whatsapp.com.
2. Clique no ícone da extensão para escolher o que desfocar.
3. Use Alt+X para ligar ou desligar rapidamente.

Privacidade
A extensão funciona somente em web.whatsapp.com e apenas muda a aparência da página. Ela não lê, copia nem envia suas mensagens, contatos ou mídias, e não usa rastreadores. Só suas preferências são salvas, no armazenamento do Chrome.

Suporte e feedback
https://github.com/henriquediasjr/whatsApp-superBlur/issues

Este projeto é independente e não é afiliado, associado nem endossado pelo WhatsApp ou pela Meta.

**Category**
Productivity (alternativa: Social & Communication)

**Single Purpose**
Desfocar visualmente o conteúdo do WhatsApp Web para proteger a privacidade do usuário.

**Primary Language**
English (default). The extension UI is translated into 18 languages: en, pt_BR, es, fr, de, it, ru, ja, ko, zh_CN, ar, hi, tr, id, pl, nl, vi, th. The store listing text can be added per language in the dashboard.

**Short Description (English)**
Blurs messages, media, names and chats on WhatsApp Web and reveals only what you point at.

**Detailed Description (English)**
Privacy Blur for WhatsApp Web blurs your WhatsApp Web content so nobody nearby can read your chats, and reveals only the item you point at with the mouse.

Features
Blurs messages, photos and videos, the chat list preview, names and profile pictures.
Also blurs the contact/group info panel, the photo viewer and the thumbnail carousel.
Blurs what you type, with its own intensity setting.
Reveals an item when you hover over it.
Ultra strict mode: reveals only the exact element under the cursor.
Optional: blur everything when you leave the window.
Alt+X shortcut to turn protection on or off.

Privacy
Works only on web.whatsapp.com and only changes how the page looks. It never reads, copies or sends your messages, contacts or media, and uses no trackers. Only your preferences are saved, in Chrome storage.

This project is independent and is not affiliated with, associated with, or endorsed by WhatsApp or Meta.

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon | 128×128 PNG | ✅ Ready | icons/icon-128.png |
| Screenshot 1 | 1280×800 | ✅ Ready | store-assets/screenshot-1-blur.png |
| Screenshot 2 | 1280×800 | ✅ Ready | store-assets/screenshot-2-hover.png |
| Screenshot 3 | 1280×800 | ✅ Ready | store-assets/screenshot-3-popup.png |
| Small Promo Tile | 440×280 | ✅ Ready | store-assets/promo-small-440x280.png |

### Screenshot Notes
Todos os screenshots usam conversas fictícias (nenhum dado real). 1: conversa e lista desfocadas. 2: uma mensagem revelada ao passar o mouse. 3: popup de configurações.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| storage | permissions | Salva as preferências do usuário (o que desfocar, intensidade, modo ultra restrito) para que persistam entre sessões. Nenhum conteúdo de conversas é salvo. |
| https://web.whatsapp.com/* | host_permissions | Necessário para aplicar o desfoque visual na página do WhatsApp Web, o único site em que a extensão funciona. O conteúdo da página não é lido nem transmitido. |

O atalho de teclado (`commands`) e o aviso de desinstalação (`runtime.setUninstallURL`) não exigem permissões adicionais.

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
|-----------|-----------|------------------------|---------|---------------------------|
| Personally identifiable info | No | No | — | No |
| Health info | No | No | — | No |
| Financial info | No | No | — | No |
| Authentication info | No | No | — | No |
| Personal communications | No | No | — | No |
| Location | No | No | — | No |
| Web history | No | No | — | No |
| User activity | No | No | — | No |
| Website content | No | No | — | No |

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL**
https://github.com/henriquediasjr/whatsApp-superBlur/blob/main/PRIVACY.md

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name**: henriquediasjr (ajuste conforme sua conta de desenvolvedor)

**Contact Email**: PREENCHER (obrigatório no painel; será público e precisa ser verificado)

**Support URL**: https://github.com/henriquediasjr/whatsApp-superBlur/issues

**Homepage URL**: https://github.com/henriquediasjr/whatsApp-superBlur

## Uninstall Feedback

Ao desinstalar, a extensão abre o formulário de feedback em https://github.com/henriquediasjr/whatsApp-superBlur/issues/new?template=uninstall-feedback.yml (definido com `chrome.runtime.setUninstallURL`).

## Version History

| Version | Date | Summary |
|---------|------|---------|
| 1.0.0 | 2026-11-30 | Primeira versão: desfoque de mensagens, mídias, nomes, lista de conversas, painel de dados e visualizador de fotos; modo ultra restrito; atalho Alt+X; formulário de feedback ao desinstalar. |

## Pre-Publish Checklist
- [ ] Preencher e-mail de contato e verificá-lo no painel
- [ ] Criar conta de desenvolvedor (taxa única de US$ 5)
- [ ] Enviar ZIP (whatsapp-privacy.zip) e os assets de store-assets/
- [ ] Preencher aba Privacidade (single purpose, justificativas, certificações)
