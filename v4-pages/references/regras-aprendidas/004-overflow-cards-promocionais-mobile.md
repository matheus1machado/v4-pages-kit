# Regra Aprendida 004 — Prevenir Overflow em Cards Promocionais no Mobile (`375×812`)

- **Problema Real:** Cards de oferta/crediário com títulos grandes, badges ou grades multi-colunas vazaram horizontalmente a largura da tela no celular.
- **Causa Raiz:** Tamanhos de fonte fixos muito altos em títulos promocionais e grids sem `min-width: 0` ou breakpoint para 1 coluna em `<= 640px`.
- **Regra Obrigatória:** Em cards promocionais e blocos de preço/parcela, usar `clamp()` em títulos, `grid-template-columns: 1fr` no mobile, `min-width: 0` em filhos de grid/flex e testar `document.documentElement.scrollWidth <= window.innerWidth` em `375×812`.
- **Como Validar:** Subagente `browser` em viewport `375×812` na Etapa 4 confirmando zero overflow horizontal.
