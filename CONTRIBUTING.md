# Como Usar e Contribuir com o Ecossistema `v4-pages`

Mantenedor / Aprovador da `main`: **Matheus Machado (`@matheus1machado`)**

---

## 1. Instalação em 1 Minuto (Qualquer IA)
1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd "V4 Pages"
   ```
2. Rode o auto-instalador (ou peça para sua IA rodar):
   ```bash
   node tools/setup-env.mjs
   ```
   - **Antigravity:** linka automaticamente em `~/.gemini/config/skills/v4-pages`.
   - **Claude Code:** linka automaticamente em `~/.claude/skills/v4-pages`.
   - **Codex CLI:** linka automaticamente em `~/.codex/skills/v4-pages`.
   - **ChatGPT Web (Projects / Custom GPT):** rode `node tools/setup-env.mjs --chatgpt` e use os arquivos gerados em `dist/chatgpt/`.

---

## 2. Como Manter Atualizado
Antes de iniciar um novo projeto:
```bash
git checkout main
git pull origin main
```
Todas as novas regras, setores, peças do `kit/` e scripts de `tools/` atualizam automaticamente na sua máquina.

---

## 3. Como Contribuir (Branches + Pull Request)
> **Dica:** Você não precisa fazer isso na mão — ao terminar um projeto, a própria skill (`v4-pages/subskills/contribuir-git.md`) pergunta se você quer enviar melhorias, configura seu Git se ainda não estiver pronto e cria a branch automaticamente.

Regras para PRs aprovados rapidamente:
1. **Zero dados de clientes (Client Leak Guard):** Nunca envie nada da pasta `projetos/` nem cite nomes reais de clientes, telefones, endereços, domínios ou IDs de GTM/Pixel/GreatPages em `v4-pages/`, `kit/` ou `tools/`.
2. **Valide antes de subir:**
   ```bash
   node tools/check-client-leak.mjs --community
   ```
3. **Crie sua branch pessoal** (nunca dê push direto na `main`):
   ```bash
   git checkout -b contrib/<seu-nome>/<slug-melhoria>
   git add v4-pages/ kit/ tools/ CLAUDE.md AGENTS.md CONTRIBUTING.md
   git commit -m "feat(v4-pages): <descrição objetiva>"
   git push -u origin contrib/<seu-nome>/<slug-melhoria>
   ```
4. **Abra o Pull Request para `main`** — o GitHub rodará o check automático e notificará `@matheus1machado` para revisão e aprovação.
