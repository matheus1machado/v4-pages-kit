# Sub-skill: Teste A/B no V4 Pages (`teste-ab`)

Carregada pela orquestradora `v4-pages` sempre que o objetivo for **criar uma Variação B**, **otimizar uma variação existente** ou **gerenciar um experimento A/B** no V4 Pages (GreatPages MCP).

## 1. Regras Críticas de Experimento A/B
- **Regra técnica do GreatPages (`default` vs `html`):** Páginas do tipo `default` (blocos) **não podem** misturar variação `html`. Quando a Versão A original for `default` e a Versão B for HTML customizado, crie a estrutura em página `tipo: html` conforme [v4-pages-mcp.md](../references/base/v4-pages-mcp.md).
- **Paridade de conversão obrigatória:**
  - Nunca altere nomes/IDs de campos de formulário, eventos de conversão ou destino de leads sem registrar no `README.md`.
  - Ao sincronizar via `pages_html_sync`, confira obrigatoriamente **`conversions_lost: null`** e **`unresolved: 0`**.
- **Isolamento de hipótese:** Documente no `README.md` qual é a hipótese do Teste A/B (o que mudou entre A e B e qual métrica define o vencedor).
- **Preservação do experimento rodando:**
  - Antes de publicar alterações, verifique o status com `ab_tests_get`.
  - Se a publicação pausar o teste A/B, **retome imediatamente** (`ab_tests_start` ou fallback cirúrgico no browser se o MCP exigir confirmação interativa) e confirme via `ab_tests_get` que o status voltou para **`Rodando`** com a divisão de tráfego correta (ex.: `50% / 50%`).

## 2. Checklist Extra (Etapa 4)
- [ ] Hipótese do experimento e variações (`A` e `B`) documentadas no `README.md` com seus IDs?
- [ ] Paridade de campos de formulário, WhatsApp, scripts e eventos de tracking preservada?
- [ ] `pages_html_sync` retornou `conversions_lost: null` e `unresolved: 0`?
- [ ] Ambas as variações validadas via `?gvariation=<id>` em Desktop (`1440×900`) e Mobile (`375×812`)?
- [ ] Experimento confirmado no status **`Rodando`** após publicação?
