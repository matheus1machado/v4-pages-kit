# CLAUDE.md — Constituição Raiz do Workspace V4 Pages (Template)

> Este arquivo é lido automaticamente no início de toda sessão (Claude Code, Antigravity, Codex) para eliminar **Context Rot**. Todos os projetos isolados em `projetos/<slug>/` herdam estas regras.

## 1. Mapa do Workspace
- `v4-pages/` — Skill comunitária orquestradora (regras, sub-skills, setores anonimizados, templates e `regras-aprendidas/`).
- `kit/` — Peças HTML/CSS/JS validadas e prontas para reutilização.
- `tools/` — Scripts determinísticos de instalação, auditoria técnica, validação de assets, Client Leak Guard e empacotamento ZIP.
- `projetos/<slug>/` — Projetos isolados de clientes (`PLANO.md`, `README.md`, `DESIGN.md`, `assets/`, `index.html`). **100% no `.gitignore` — nunca sobe para o Git.**

## 2. Regras Inegociáveis (Anti-Context Rot)
1. **Memória em disco:** Toda decisão de negócio vai para `projetos/<slug>/README.md` e todo progresso/erro vai para `projetos/<slug>/PLANO.md`.
2. **Pesquisa em Subagente:** Delegue leitura de sites externos, concorrentes e inspeções visuais para subagentes em janela isolada (`v4-pages/references/base/protocolo-subagentes.md`).
3. **Ciclo das 4 Etapas (`/grill-me`):** Etapa 1 (Anamnese) → Etapa 2 (Assets & `DESIGN.md`) → Etapa 3 (Criação) → Etapa 4 (Revisão via `tools/` + Browser Desktop/Mobile).
4. **Circuit Breaker (`> 2 erros`):** Ao errar mais de 2 vezes no mesmo ponto, pare, peça orientação ao usuário e, após aprovação, grave nova regra em `v4-pages/references/regras-aprendidas/`.
5. **Trava de Publicação V4 Pages:** Nunca sincronize ou publique via GreatPages MCP sem validação em `localhost` + scripts `tools/` + aprovação explícita do usuário.
6. **Client Leak Guard:** Nunca copie nomes, endereços, telefones, domínios, logos ou IDs de um cliente para outro projeto nem para arquivos comunitários.
