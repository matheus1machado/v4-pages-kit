# Padrões Modernos de CSS, Microinterações & UX Mobile

Catálogo obrigatório da Camada 1. Peças prontas correspondentes estão disponíveis em `kit/` na raiz do workspace.

---

## 1. Botões com Padding Óptico e Escalável (`kit/buttons-optical-tactile.css`)
Nunca use paddings fixos em pixels (`padding: 8px 16px`). Use unidades tipográficas (`em`, `1lh`, `1cap`) para compensar o espaço vazio do `line-height` e escalar automaticamente com `font-size`:

```css
button, .btn {
  --py: 0.5em;
  --px: calc(var(--py) + (1lh - 1cap) / 2);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--px);
  padding: var(--py) var(--px);
}

button .icon, .btn .icon {
  height: 1lh;
  aspect-ratio: 1;
  margin-inline: calc(var(--py) - var(--px));
}
```

---

## 2. Botões Táteis com Iluminação em 4 Camadas (Apenas CTA Primário)
Quando o design system pedir acabamento tátil/premium no CTA principal (nunca em cards estáticos ou botões secundários), simule luz superior com micro-gradiente tonal da **mesma matiz** + 4 camadas de `box-shadow` + inversão física no `:active`.
> **Regra Aprendida `001`:** Use sempre `border: 0` (nunca `border: 1px solid transparent`, que empurra os `inset` shadows para dentro criando borda dupla).

```css
.btn-primary {
  --btn-bg-top: #7c7cff;
  --btn-bg-base: #5b5bf0;
  --btn-glow: #5b5bf099; /* Em dark mode reduzir alpha para ~35-45% */

  border: 0;
  background: linear-gradient(var(--btn-bg-top), var(--btn-bg-base));
  box-shadow:
    inset 0 1px 0 #ffffff59,         /* 1. Luz na borda superior */
    inset 0 -2px 0 #0003,            /* 2. Sombra interna na base */
    0 1px 2px #0006,                 /* 3. Sombra curta de contato */
    0 8px 24px -6px var(--btn-glow); /* 4. Reflexo difuso na cor do botão */
  transition: translate 0.12s ease, box-shadow 0.12s ease, filter 0.12s ease;
}

.btn-primary:hover { filter: brightness(1.04); }

.btn-primary:active {
  translate: 0 1px;
  box-shadow: inset 0 2px 4px #0004;
}
```

---

## 3. UX Mobile: Formulários Sempre Acima do Teclado Virtual (`kit/form-mobile-keyboard.css`)
Nunca deixe o teclado virtual cobrir o input ativo ou o CTA no mobile:
1. `<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content">`
2. Container em `min-height: 100dvh` (nunca `100vh` fixo).
3. `scroll-margin-bottom: 96px` nos inputs/textareas + `scrollIntoView({ behavior: 'smooth', block: 'center' })` no foco quando necessário.
4. Barra de CTA com `position: sticky; bottom: 0; padding-bottom: calc(12px + env(safe-area-inset-bottom));`.

---

## 4. Alinhamento Óptico de Ícones em Texto Multilinha (`kit/icon-multiline-box.css`)
Nunca use `align-items: center` em toasts/alertas/cards onde o texto pode quebrar em 2+ linhas:

```css
.box {
  --py: 0.75em;
  --px: calc(var(--py) + (1lh - 1cap) / 2);
  display: flex;
  align-items: start;
  gap: var(--px);
  padding: var(--py) var(--px);
}

.box .icon {
  --size: 1.25em;
  flex: none;
  width: var(--size);
  height: var(--size);
  margin-block: calc((1lh - var(--size)) / 2);
  margin-inline: calc((1cap - var(--size)) / 2);
}
```

---

## 5. Carrossel Moderno com Scroll-Driven Animations (`kit/carousel-scroll-snap.css`)
CSS puro (`scroll-snap-type: x mandatory`, `scroll-snap-align: center`, `animation-timeline: view(inline)`), escalando o card central (`30%–70%`) para `1` e reduzindo extremidades (`0%`, `100%`) para `scale: 0.85; opacity: 0.5`.

---

## 6. Header Colapsável com `scroll-timeline` (`kit/header-scroll-collapse.css`)
Zero `scroll` listener em JS: `scroll-timeline-name: --page` no container rolável e `position: sticky; top: 0; animation: collapse linear both; animation-timeline: --page; animation-range: 0 100px;` no header.

---

## 7. Checkbox Animado Estilo Material (`kit/checkbox-material.css`)
Preserva `<input type="checkbox">` nativo dentro de `<label>`, desenha `<path>` SVG com `stroke-dasharray: 24; stroke-dashoffset: 24;` e ativa via `label:has(:checked) .cb svg path { stroke-dashoffset: 0; }` + state layer circular em `::before`.

---

## 8. Input com Floating Label e Linha Central Crescente (`kit/input-floating-label.css`)
Bloco tonal limpo com label elevado via `:focus-within` / `:has(input:not(:placeholder-shown))` e pseudo-elemento `::after` de `2px` animando `scale: 0 1 → 1` a partir de `transform-origin: center` (ou `left`).

---

## 9. Cantos Contínuos Estilo Apple (`corner-shape: superellipse(3)`)
Use sempre como *progressive enhancement* com `border-radius` declarado antes como fallback universal (`border-radius: 48px; corner-shape: superellipse(3);`).
