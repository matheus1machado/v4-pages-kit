# DESIGN.md — `<Nome do Projeto>` (Fonte Única de Verdade)

Sistema visual exclusivo deste projeto, construído sob a skill `v4-pages` (sem clonar a estrutura do site institucional do cliente).

---

```yaml
name: "<Nome do Produto / Campanha>"
theme: "light" # ou "dark"
style: "editorial-minimalista" # editorial-minimalista | varejo-conversao | saas-tatil

colors:
  canvas: "#F8FAFC"
  surface: "#FFFFFF"
  surface-elevated: "#F1F5F9"
  border-subtle: "rgba(15, 23, 42, 0.10)"
  text-primary: "#0F172A"
  text-secondary: "#334155"
  text-muted: "#64748B"
  accent: "#0F766E"           # 1 cor de destaque principal (Regra 90/9/1)
  accent-foreground: "#FFFFFF"
  semantic-positive: "#16A34A"
  semantic-warning: "#D97706"
  semantic-danger: "#DC2626"

typography:
  font-sans: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
  font-accent: "Newsreader, Georgia, serif" # opcional
  numeric-variant: "tabular-nums"
  ratio: 1.25 # Major Third — máx. 4 a 5 tamanhos por tela
  weights: [400, 600] # Máx. 2 pesos
  scale:
    label: { size: "0.75rem", line-height: "1.4" }      # 12px (apenas labels/captions)
    body: { size: "1rem", line-height: "1.5" }          # 16px (mínimo para parágrafos)
    h3: { size: "1.25rem", line-height: "1.25" }        # 20px
    h2: { size: "1.5625rem", line-height: "1.2" }       # 25px
    h1: { size: "1.9375rem", line-height: "1.15" }      # 31px (ou 39px / 2.4375rem em Hero)

spacing:
  unit: "8px"

finish:
  radius:
    container: "12px"   # ou 0px no estilo editorial-minimalista
    control: "8px"      # independente em containers com padding >= 16px
    tight-inner: "calc(var(--outer-radius) - var(--border) - var(--padding))"
  border:
    default: "1px solid rgba(15, 23, 42, 0.10)"
  shadow:
    static-card: "none"
    overlay: "0 2px 6px rgba(15, 23, 42, 0.08), 0 12px 28px rgba(15, 23, 42, 0.14)"
```

## Regras Inegociáveis de Implementação
- **Botões ópticos:** `--py: 0.5em; --px: calc(var(--py) + (1lh - 1cap) / 2); gap: var(--px); padding: var(--py) var(--px);` e `.icon { height: 1lh; aspect-ratio: 1; margin-inline: calc(var(--py) - var(--px)); }`.
- **CTA Primário tátil (se aplicável):** `border: 0` + micro-gradiente tonal + 4 camadas de `box-shadow` + `:active { translate: 0 1px; box-shadow: inset 0 2px 4px #0004; }`.
- **Formulários mobile:** `interactive-widget=resizes-content`, `min-height: 100dvh`, `scroll-margin-bottom: 96px`, barra de CTA `position: sticky; bottom: 0;`.
- **Anti-Slop:** Zero gradiente roxo-azul gratuito, zero centralização total da página, zero travessões excessivos, zero palavra solta em gradiente na headline.
