# Segurança, Privacidade (LGPD/ANPD), Tracking & Acessibilidade

Padrão básico obrigatório da Camada 1 para **todas** as LPs e Sites criados no V4 Pages (consolidado a partir de casos reais de produção).

---

## 1. Cookies & LGPD (Lei nº 13.709/2018 + Guia ANPD)
- **Consentimento livre, informado e inequívoco:** É **proibido** usar banner que só tem o botão "Aceitar" (consentimento forçado).
- **Banner obrigatório (`kit/cookie-banner-lgpd.html`):** Deve oferecer **2 ações claras com mesmo destaque visual**:
  1. **Aceitar tudo** (habilita analytics/marketing).
  2. **Apenas obrigatórios** (mantém apenas cookies estritamente necessários).
- Persistir a escolha em `localStorage` / cookie técnico e respeitar antes de disparar tags opcionais quando aplicável.
- **Link visível de Política de Privacidade** no rodapé e próximo ao botão de envio de formulários.

---

## 2. Segurança Web & Blindagem de Formulários
- **Links externos (`target="_blank"`):** Sempre incluir `rel="noopener noreferrer"`.
- **Sanitização e validação de formulários:**
  - Nunca injetar input do usuário com `innerHTML` (usar `textContent`).
  - Validar tipos nativos (`type="email"`, `type="tel"`, `required`, `maxlength`) e aplicar máscaras limpas sem quebrar autofill.
  - Prevenir duplo envio desabilitando o botão durante o submit (com feedback claro).
- **Headers recomendados (quando hospedado fora do GreatPages, ex.: cPanel/Hostgator `.htaccess` ou Cloudflare):**
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` restritivo e `Content-Security-Policy` compatível com GTM/GA4/Meta/fontes.
- **HTTPS/SSL obrigatório:** Nunca referenciar assets com `http://` (evita *mixed content*).

---

## 3. Tracking Padrão (GTM, GA4, Meta Pixel, UTMs & Watson)
- **Antes de publicar, confirmar na Etapa 2 (e registrar no `README.md`):**
  - ID do **Google Tag Manager (`GTM-XXXXXXX`)** (head + noscript body).
  - ID do **GA4 (`G-XXXXXXXXXX`)** e **Meta Pixel** (preferencialmente orquestrados via GTM).
  - **Watson (rastreamento de atribuição):** quando contratado pelo cliente, instalar o script oficial do Watson para interceptar cliques de WhatsApp e atribuir UTMs (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `gclid`, `fbclid`).
- **Nunca hardcodar IDs de GTM/Pixel/Watson de outro cliente** (validado pelo `tools/check-client-leak.mjs`).

---

## 4. SEO, Favicon & Acessibilidade (WCAG AA)
- `<!DOCTYPE html>` com `<html lang="pt-BR">` e `<meta charset="UTF-8">`.
- `<title>`, `<meta name="description">`, OpenGraph (`og:title`, `og:description`, `og:image`), palavras-chave configuradas no V4 Pages e **Favicon** (`.svg` ou `.png`).
- Exatamente **1 `<h1>`** por página, hierarquia lógica de headings, `alt` descritivo em imagens informativas (`alt=""` em decorativas), contraste `>= 4.5:1` e `:focus-visible` visível em todos os controles interativos.
