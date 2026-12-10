# CLAUDE.md — Constituição Raiz do Workspace V4 Pages

> **Anti-Context Rot:** Este arquivo é lido automaticamente no início de toda sessão (Claude Code, Antigravity, Codex). Nenhuma regra crítica depende do histórico do chat — tudo mora em disco aqui, em `v4-pages/` e dentro de cada projeto isolado em `projetos/<slug>/`.

## 1. Estrutura do Workspace
- `v4-pages/` — Skill orquestradora comunitária (`SKILL.md`, `subskills/`, `references/`).
- `kit/` — Peças HTML/CSS/JS reutilizáveis e validadas.
- `tools/` — Scripts determinísticos Node.js (`setup-env.mjs`, `audit-html.mjs`, `check-assets.mjs`, `check-client-leak.mjs`, `package-zip.mjs`).
- `projetos/<slug>/` — Projetos **100% isolados** por cliente (`PLANO.md`, `README.md`, `DESIGN.md`, `assets/`, `index.html`). **Ignorado pelo `.gitignore` — nunca sobe para o Git comunitário.**

## 2. Regras Inegociáveis (Herdadas por Todo Projeto)
1. **Ordem de Execução Anti-Context Rot:**
   - **Passo 1:** Toda pesquisa de site do cliente, concorrentes, docs extensos ou inspeção visual em browser **deve rodar em subagente com janela isolada** (`v4-pages/references/base/protocolo-subagentes.md`), devolvendo apenas resumo limpo para a conversa principal.
2. **Ciclo das 4 Etapas (`/grill-me`):**
   - **Etapa 1:** Anamnese (`/grill-me`) → cria `projetos/<slug>/PLANO.md` + `README.md` e define Sub-skill + Setor + Estilo.
   - **Etapa 2:** Captação de Assets & Padrão (`/grill-me`) → cria `DESIGN.md` (sem clonar site institucional) e seleciona peças do `kit/`.
   - **Etapa 3:** Criação de Fato (`/grill-me`) → implementa usando `kit/` + referências e atualiza `PLANO.md` / `README.md`.
   - **Etapa 4:** Revisão & Auditoria → roda `tools/audit-html.mjs`, `tools/check-assets.mjs`, `tools/check-client-leak.mjs` + subagente `browser` (Desktop `1440×900` e Mobile `375×812`).
3. **Circuit Breaker (`> 2 erros`):** Se a IA errar **mais de 2 vezes** no mesmo ponto, PARE imediatamente, volte ao usuário para guiar e, após aprovação, grave a causa raiz em `v4-pages/references/regras-aprendidas/00X-<slug>.md`.
4. **Trava de Publicação V4 Pages MCP:** Nunca sincronize (`pages_html_sync`) ou publique (`pages_publish`) no V4 Pages sem prévia local validada + scripts `tools/` aprovados + **aprovação explícita do usuário**.
5. **Client Leak Guard:** Projetos reais viram apenas arquétipos estruturais (design, estrutura de copy, regras de arquitetura). **Nomes, marcas, endereços, telefones, domínios, logos e IDs de clientes NUNCA podem ser replicados** entre projetos ou enviados ao Git comunitário.
6. **Fechamento Comunitário (Git):** Ao concluir um projeto, pergunte se foi finalizado e se há melhorias para enviar via `v4-pages/subskills/contribuir-git.md` em branch pessoal (`contrib/<usuario>/<slug>`) para aprovação de `@matheus1machado` na `main`.

## 3. Instalação Rápida em Qualquer Máquina
```bash
git clone <url-do-repositorio>
node tools/setup-env.mjs
```
O instalador detecta automaticamente **Antigravity**, **Claude Code**, **Codex CLI** (criando links simbólicos) e gera o pacote `dist/chatgpt/` para **ChatGPT Web**.
