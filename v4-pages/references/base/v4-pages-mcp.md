# Operação Real no V4 Pages (GreatPages MCP)

Guia operacional extraído de publicações reais no **V4 Pages** (`https://editor.mktlab.app/` / `https://builder.mktlab.app/`) via MCP oficial **`greatpages`**.

---

## 1. Regras Arquiteturais do V4 Pages / GreatPages
1. **Páginas `default` (blocos) vs `html`:**
   - Uma página do tipo `default` **não aceita** variações `html` em Teste A/B.
   - Para publicar HTML customizado (ou criar Teste A/B em HTML), utilize uma página de **`tipo: html`** dentro do projeto correspondente.
2. **Trava de Segurança (Regra do Workspace):**
   - **NUNCA** execute ferramentas de escrita (`pages_html_sync`, `pages_publish`, `pages_update`, `ab_tests_*`) antes de:
     1. Validar localmente em `localhost` (Desktop `1440×900` e Mobile `375×812`).
     2. Rodar os scripts de `tools/` (`audit-html.mjs`, `check-assets.mjs`, `check-client-leak.mjs`).
     3. Receber **aprovação explícita do usuário**.

---

## 2. Fluxo Seguro de Upload, Sync e Publicação via MCP
1. **Conferir projeto e página:** `projects_get` / `pages_get` e, se houver experimento, `ab_tests_get` (anote todos os IDs no `README.md` do projeto).
2. **Empacotar/Subir Assets:**
   - Para novas imagens: use `images_upload_start` + `images_create` (ou empacote com `node tools/package-zip.mjs projetos/<slug>` para `pages_upload_start` + `pages_import_html`).
3. **Sincronizar HTML (`pages_html_sync`):**
   - Confira obrigatoriamente na resposta:
     - **`conversions_lost: null`** (nenhum formulário/evento de conversão perdido).
     - **`unresolved: 0`** (nenhum asset quebrado ou não resolvido).
   - Se `conversions_lost` não for `null` ou `unresolved > 0`, **não publique** — corrija e sincronize novamente.
4. **Scripts e SEO:**
   - Gerencie scripts (GTM, Watson, etc.) via `pages_scripts_list` / `pages_scripts_create` / `pages_scripts_update`.
   - Atualize título, descrição e palavras-chave em Informações & SEO via `pages_update`.
5. **Publicar (`pages_publish`):**
   - Publique a página e valide a URL pública em produção (HTTP `200` nas imagens e layout intacto em Desktop/Mobile).
6. **Preservação de Teste A/B Ativo:**
   - Publicar uma página com Teste A/B pode pausar o experimento.
   - Tente retomar via `ab_tests_start`.
   - **Fallback cirúrgico:** se `ab_tests_start` via `mcp-remote` exigir confirmação interativa e não iniciar, acione o subagente `browser` na sessão logada (`https://builder.mktlab.app/ab-tests/<id>`) para clicar em **Retomar**, e depois confirme via `ab_tests_get` que o status voltou para **`Rodando`**.
