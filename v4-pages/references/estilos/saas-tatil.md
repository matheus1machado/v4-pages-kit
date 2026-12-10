# Direção Estética: SaaS Moderno & Tátil

Indicado para: **Startups, SaaS B2B, Ferramentas Digitais, Produtos de Tecnologia e Dashboards**.

## Tokens & Princípios
- **Base neutra 90/9/1:** Superfícies sólidas neutras (`#090B0E`/`#111419` no dark; `#F8FAFC`/`#FFFFFF` no light) com bordas `1px` translúcidas e `box-shadow: none` em cards estáticos.
- **CTA Primário Tátil:** Iluminação em 4 camadas (`kit/buttons-optical-tactile.css`) + padding óptico (`em`/`lh`/`cap`) restrito ao CTA principal, com inversão física no `:active`.
- **Microinterações CSS puras:** Priorize `kit/header-scroll-collapse.css`, `kit/checkbox-material.css`, `kit/input-floating-label.css` e `kit/carousel-scroll-snap.css` (zero JS desnecessário).
- **Raios concêntricos:** `outer - border - padding` em popovers/menus apertados (`< 16px`) e raios independentes em dialogs amplos (`>= 16px`).
- **Proibido:** Gradiente roxo→azul padrão, palavra solta em gradiente na headline (*"faster"/"smarter"*), *orbs* desfocados e *eyebrows* acima de todo título.
