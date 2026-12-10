# Sub-skill: Landing Page de Conversão (`lp-conversao`)

Carregada pela orquestradora `v4-pages` sempre que o projeto for uma **Landing Page (Lead Hunter / Conversão / Campanha)**.

## 1. Regras Específicas de LP
- **Proposta única acima da dobra (Hero):** Headline direta (sem palavra isolada em gradiente), subtítulo claro, 1 CTA primário dominante + no máximo 1 CTA secundário subordinado.
- **Nunca clonar o site institucional (Regra Aprendida `002`):** Herde paleta, tipografia e tom de voz do cliente, mas desenhe uma arquitetura narrativa exclusiva de conversão.
- **Hierarquia de CTAs travada no `README.md` (Regra Aprendida `003`):** Defina explicitamente qual botão é o **CTA #1** (ex.: Triagem / Formulário) e qual é o **CTA #2** (ex.: WhatsApp) e nunca os inverta em revisões.
- **Mobile-first real (`375×812`):**
  - Formulário acima de blocos secundários (endereço/mapa) quando o foco for captação.
  - Formulário sempre visível acima do teclado virtual (`kit/form-mobile-keyboard.css`).
  - Zero texto ou card promocional vazando largura (`overflow-x: hidden` nunca substitui corrigir o grid).
- **Fluxo narrativo recomendado:**
  1. Hero (Dor/Promessa + CTA #1 + Prova rápida)
  2. Problema / Diagnóstico / Oferta
  3. Solução / Diferenciais / Catálogo
  4. Prova Social / Autoridade / Localização
  5. Formulário / Captação (com LGPD) + FAQ curto
  6. Rodapé limpo (logo, redes sociais clicáveis, endereço enxuto, política de privacidade e copyright)

## 2. Peças Recomendadas do `kit/`
- `kit/buttons-optical-tactile.css`
- `kit/form-mobile-keyboard.css`
- `kit/cookie-banner-lgpd.html`
- `kit/header-scroll-collapse.css` (quando houver barra fixa no topo)
- `kit/icon-multiline-box.css` (listas de benefícios, avisos e toasts)
- `kit/carousel-scroll-snap.css` (provas sociais ou vitrine de ofertas no mobile)

## 3. Checklist Extra (Etapa 4)
- [ ] Hero entrega proposta de valor + CTA #1 visível sem rolar em Desktop (`1440×900`) e Mobile (`375×812`)?
- [ ] Ordem de blocos no Mobile prioriza conversão (formulário/CTA antes de informações secundárias)?
- [ ] Hierarquia CTA #1 vs CTA #2 bate 100% com o `README.md` do projeto?
- [ ] Tracking (GTM / GA4 / Meta Pixel / Watson) + Banner Cookies LGPD/ANPD conferidos?
