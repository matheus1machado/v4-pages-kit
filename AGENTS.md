# AGENTS.md — Constituição do Workspace V4 Pages

Leia e siga integralmente as instruções de [CLAUDE.md](./CLAUDE.md) e da skill orquestradora [v4-pages/SKILL.md](./v4-pages/SKILL.md).

Resumo de boot obrigatório:
1. Delegue pesquisa de sites externos e inspeções visuais para subagentes em janela isolada.
2. Siga as 4 etapas (`/grill-me`) atualizando sempre `projetos/<slug>/PLANO.md` e `projetos/<slug>/README.md`.
3. Rode `tools/audit-html.mjs`, `tools/check-assets.mjs` e `tools/check-client-leak.mjs` na Etapa 4.
4. Nunca publique no V4 Pages MCP sem aprovação explícita do usuário.
5. Nunca copie dados de clientes reais entre projetos ou para arquivos comunitários.
