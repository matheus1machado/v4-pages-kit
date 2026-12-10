# Sub-skill: Site Institucional (`site-institucional`)

Carregada pela orquestradora `v4-pages` sempre que o projeto for um **Site Institucional** (multi-seção ou multi-página).

## 1. Regras Específicas de Site Institucional
- **Arquitetura de informação limpa:** Menu de topo enxuto (máx. 5–6 links + 1 CTA principal), com colapso suave via `kit/header-scroll-collapse.css` quando apropriado e menu mobile acessível.
- **Quebra intencional de alinhamento (Anti-IA):** Não centralize todas as seções. Combine hero/editorial alinhado à esquerda, grids assimétricos (`7/5` ou `8/4`) e respiro vertical consistente (escala `8px`).
- **SEO & Metadados obrigatórios:**
  - Apenas 1 `<h1>` por página; hierarquia semântica `h1 → h2 → h3`.
  - `<title>`, `<meta name="description">`, OpenGraph (`og:title`, `og:description`, `og:image`), `canonical`, `lang="pt-BR"`, Favicon SVG/PNG e `alt` descritivo em todas as imagens.
- **Institucional completo no rodapé:** Logo oficial, ícones sociais clicáveis (Instagram/LinkedIn/WhatsApp) com `target="_blank" rel="noopener noreferrer"`, endereço enxuto (sem bloco desproporcional), links legais (Política de Privacidade / Termos) e dados obrigatórios do setor.

## 2. Peças Recomendadas do `kit/`
- `kit/buttons-optical-tactile.css`
- `kit/header-scroll-collapse.css`
- `kit/cookie-banner-lgpd.html`
- `kit/input-floating-label.css` ou `kit/form-mobile-keyboard.css`
- `kit/icon-multiline-box.css`

## 3. Checklist Extra (Etapa 4)
- [ ] Navegação funciona em Desktop e Mobile sem quebrar links âncora ou subpáginas?
- [ ] SEO completo (`<title>`, `description`, `og:*`, 1 `<h1>`, `alt` em todas as imagens, Favicon)?
- [ ] Rodapé com endereço enxuto, ícones sociais clicáveis e links legais funcionando?
- [ ] Nenhum dos 5 sinais de site feito por IA presente (`references/base/anti-slop.md`)?
