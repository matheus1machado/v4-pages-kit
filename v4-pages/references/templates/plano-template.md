# PLANO.md — `<Nome do Projeto>` (`<slug>`)

> **Documento vivo único do projeto.** Todas as 4 etapas atualizam este mesmo arquivo. Nunca criar planos paralelos.

## Metadados & Roteamento da Skill
- **Slug / Pasta:** `projetos/<slug>/`
- **Sub-skill selecionada:** `v4-pages/subskills/<lp-conversao | site-institucional | teste-ab | auditoria-restyle>.md`
- **Setor / Compliance:** `references/setores/<arquivo>.md`
- **Direção Estética:** `references/estilos/<arquivo>.md`
- **Peças do `kit/` selecionadas:** `buttons-optical-tactile.css`, `form-mobile-keyboard.css`, `cookie-banner-lgpd.html`, ...
- **Etapa atual:** `[1 | 2 | 3 | 4 | Publicado]`

---

## Etapa 1 — Anamnese (`/grill-me`) & Pesquisa em Subagente
- [ ] Entrevista `/grill-me` concluída (nicho, oferta, público, compliance, estilo).
- [ ] Pesquisa de site/concorrentes delegada em **subagente isolado** (zero poluição na janela principal).
- [ ] Hierarquia de CTAs travada em `README.md` (CTA #1 vs CTA #2).
- [ ] `PLANO.md` e `README.md` criados em `projetos/<slug>/`.

## Etapa 2 — Captação de Assets & Padrão (`/grill-me`)
- [ ] Logo, fotos reais, copy, endereço, redes sociais e links validados em `projetos/<slug>/assets/`.
- [ ] Tracking confirmado (GTM, GA4, Meta Pixel, Watson) e IDs do V4 Pages registrados no `README.md`.
- [ ] `DESIGN.md` criado (sem clonar a estrutura do site institucional do cliente).
- [ ] Padrão visual aprovado pelo usuário antes de codar.

## Etapa 3 — Criação de Fato (`/grill-me`)
- [ ] HTML/CSS/JS implementado seguindo `base/` + sub-skill + setor + estilo + `kit/`.
- [ ] Escala tipográfica modular (`1.25`, máx. 4–5 tamanhos, corpo `>= 16px`, máx. 2 pesos `400`/`600`) aplicada.
- [ ] Botões com padding óptico (`em`/`lh`/`cap`) e ícones compensados (`margin-inline`).
- [ ] Formulário mobile visível acima do teclado virtual (`100dvh`, `scroll-margin-bottom`, CTA sticky).
- [ ] Banner de cookies LGPD/ANPD (`Aceitar tudo` + `Apenas obrigatórios`), Favicon e SEO aplicados.
- [ ] Prévia local (`localhost`) funcionando.

## Etapa 4 — Revisão, Auditoria & Publicação
- [ ] `node tools/audit-html.mjs projetos/<slug>/index.html` passou sem erros.
- [ ] `node tools/check-assets.mjs projetos/<slug>` passou (`0` assets quebrados).
- [ ] `node tools/check-client-leak.mjs projetos/<slug>` passou (`0` vazamentos).
- [ ] Subagente `browser` validou Desktop (`1440×900`) e Mobile (`375×812`) sem overflow nem inversão de CTAs.
- [ ] **Aprovação explícita do usuário** recebida antes de escrever no V4 Pages MCP.
- [ ] Sync no V4 Pages com `conversions_lost: null` e `unresolved: 0`, publicado e (se A/B) experimento retomado (`Rodando`).
- [ ] Pergunta de fechamento comunitário Git feita ao usuário (`subskills/contribuir-git.md`).

---

## Log de Revisões & Contador de Erros (Circuit Breaker `> 2`)

| # | Problema Detectado | Tentativas | Status | Regra Aprendida Criada? |
|:-:|:-------------------|:----------:|:------:|:------------------------|
| 1 | *(nenhum ainda)* | `0 / 2` | — | — |

> **Regra de trava:** Se qualquer linha atingir **`> 2` tentativas**, PARE imediatamente, chame o usuário para guiar e, após aprovação da correção, grave uma nova regra em `v4-pages/references/regras-aprendidas/`.
