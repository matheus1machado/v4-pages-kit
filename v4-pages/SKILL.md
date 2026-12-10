---
name: v4-pages
description: >-
  Orquestradora hierárquica anti-Context Rot para criar, auditar, refatorar (remover cara de IA / restyle) e publicar Sites, Landing Pages e Testes A/B no V4 Pages (GreatPages MCP).
  Opera em 4 etapas guiadas em modo /grill-me (Anamnese, Assets & Padrão, Criação, Revisão & Auditoria), delegando pesquisa e inspeção para subagentes em janela isolada, mantendo PLANO.md + README.md vivos, circuit breaker (> 2 erros) com auto-aprendizado em disco e fluxo comunitário de Git/PR.
  Use sempre que o usuário pedir /v4-pages, /restyle, criar/ajustar LP, site, teste A/B no V4 Pages, tirar a cara de IA de uma interface ou instalar/contribuir com o kit comunitário.
---

# V4 Pages — Orquestradora de Criação, Restyle & Publicação

Skill hierárquica desenhada para **combater o Context Rot**, padronizar entregas de alta conversão sem "cara de IA" (*AI slop*) e manter o aprendizado persistido em disco e versionado em Git pela equipe.

**Regra de ouro absoluta:** Nenhuma decisão, regra ou correção pode depender apenas da memória do chat. Tudo vive em arquivos `.md` dentro da skill (`references/`), no `CLAUDE.md` da raiz do workspace e nos documentos vivos do projeto (`projetos/<slug>/PLANO.md`, `README.md` e `DESIGN.md`).

---

## 0. Boot Limpo & Auto-Instalação (Antes da Etapa 1)

1. **Verifique o ambiente (se o usuário pedir instalação ou se a skill ainda não estiver linkada):**
   - Execute `node tools/setup-env.mjs` na raiz do workspace `V4 Pages` para detectar automaticamente **Antigravity**, **Claude Code**, **Codex CLI** (criando junctions/symlinks) ou gerar o pacote `dist/chatgpt/` para **ChatGPT Web**.
2. **Atualização comunitária (opcional no início de um novo projeto):**
   - Se a pasta for um repositório Git com `origin` configurado, pergunte se o usuário quer rodar `git pull origin main` antes de começar para puxar as regras mais recentes aprovadas pela equipe.
3. **Carregue apenas o necessário (Anti-Context Rot):**
   - Leia o `CLAUDE.md` na raiz do workspace.
   - Se o projeto já existir em `projetos/<slug>/`, leia `PLANO.md`, `README.md` e `DESIGN.md` — **não** releia histórico antigo ou páginas descartadas.
   - Carregue a **Camada 1 (Obrigatória em todas as sub-skills)**:
     - [anti-slop.md](./references/base/anti-slop.md)
     - [padroes-css-ux.md](./references/base/padroes-css-ux.md)
     - [seguranca-lgpd-tracking.md](./references/base/seguranca-lgpd-tracking.md)
     - [v4-pages-mcp.md](./references/base/v4-pages-mcp.md)
     - [protocolo-subagentes.md](./references/base/protocolo-subagentes.md)
     - [regras-aprendidas/README.md](./references/regras-aprendidas/README.md)

---

## 1. Roteamento Hierárquico (Orquestradora → Sub-skill → Perfil)

Após a **Etapa 1 (Anamnese)**, selecione e leia **exatamente 1 sub-skill** + o **setor** + o **estilo** correspondentes:

| Tipo de Demanda | Sub-skill a Carregar |
| :--- | :--- |
| Landing Page de Conversão / Lead Hunter | [subskills/lp-conversao.md](./subskills/lp-conversao.md) |
| Site Institucional / Multi-página | [subskills/site-institucional.md](./subskills/site-institucional.md) |
| Criação / Otimização de Teste A/B no V4 Pages | [subskills/teste-ab.md](./subskills/teste-ab.md) |
| Auditoria & Restyle de tela/LP/dashboard existente | [subskills/auditoria-restyle.md](./subskills/auditoria-restyle.md) |
| Fechamento comunitário (Git / Branch / PR) | [subskills/contribuir-git.md](./subskills/contribuir-git.md) |

**Perfis de Setor (Exemplos reais 100% anonimizados — NUNCA replique nomes de clientes):**
- Jurídico / Advocacia → [references/setores/juridico-oab.md](./references/setores/juridico-oab.md)
- Varejo / Local Business / Sazonal (Black Friday) → [references/setores/varejo-local-sazonal.md](./references/setores/varejo-local-sazonal.md)
- *Outro setor:* derive um perfil limpo na Anamnese e, ao final, ofereça salvá-lo anonimizado em `references/setores/` via `contribuir-git.md`.

**Direções Estéticas:**
- Minimalismo Editorial → [references/estilos/editorial-minimalista.md](./references/estilos/editorial-minimalista.md)
- Varejo & Conversão → [references/estilos/varejo-conversao.md](./references/estilos/varejo-conversao.md)
- SaaS Moderno / Tátil → [references/estilos/saas-tatil.md](./references/estilos/saas-tatil.md)

---

## 2. Fluxo Obrigatório das 4 Etapas (Modo `/grill-me`)

> **Regra de Isolamento de Projeto:** Todo novo projeto nasce em `projetos/<slug>/` contendo seus próprios `PLANO.md`, `README.md`, `DESIGN.md`, `assets/` e `index.html`, herdando `CLAUDE.md`, `kit/` e `tools/` da raiz.
> **Regra de Documentos Vivos:** Todas as 4 etapas atualizam **sempre o mesmo `PLANO.md`** (marcando checklists e registrando tentativas) e **sempre o mesmo `README.md`** (decisões de regras de negócio).

### Etapa 1 — Anamnese (`/grill-me`) + Pesquisa em Subagente
1. **Pergunte ao usuário (estilo `/grill-me`, objetivo e direto)** até fechar:
   - Cliente, nicho/setor e restrições legais/compliance (ex.: OAB, CFM, ANVISA, LGPD).
   - Tipo de entrega (LP, Site, Teste A/B ou Restyle) e objetivo principal (Lead/WhatsApp/Formulário/Venda).
   - Público-alvo, oferta principal, hierarquia exata de CTAs (qual é o CTA #1 e qual é o CTA #2 — travado para nunca inverter).
   - Estilo visual desejado e referências (URL do site atual do cliente, concorrentes, materiais).
2. **Passo 1 Anti-Context Rot — Pesquisa em Subagente:**
   - Sempre que houver site do cliente, páginas de referência ou documentação extensa para inspecionar, **delegue a leitura para um subagente** (`research` ou `browser`) seguindo [protocolo-subagentes.md](./references/base/protocolo-subagentes.md).
   - Receba apenas o resumo estruturado (paleta, fontes, tom, seções, ativos) sem poluir a conversa principal.
3. **Crie os documentos vivos** em `projetos/<slug>/`:
   - `PLANO.md` a partir de [plano-template.md](./references/templates/plano-template.md) (já apontando qual sub-skill, setor e estilo foram escolhidos).
   - `README.md` a partir de [readme-negocio-template.md](./references/templates/readme-negocio-template.md) com todas as regras de negócio fechadas.

### Etapa 2 — Captação de Assets & Definição do Padrão (`/grill-me`)
1. **Pergunte e valide todos os assets reais** antes de criar código:
   - Logo oficial, fotos reais (ou autorização explícita para geração de imagens sem rostos/clichês), copy aprovada, endereço real, links sociais (Instagram/LinkedIn/WhatsApp), política de privacidade, scripts de tracking (GTM, GA4, Meta Pixel, Watson) e ID do projeto/página no V4 Pages.
   - Salve tudo em `projetos/<slug>/assets/`.
2. **Crie `projetos/<slug>/DESIGN.md`** a partir de [design-md-template.md](./references/templates/design-md-template.md):
   - Extrair o Design System do cliente **sem copiar a estrutura do site institucional** (regra aprendida `002`).
   - Escolha quais peças prontas de `kit/` serão reutilizadas.
3. **Atualize `PLANO.md` e `README.md`** e peça confirmação do padrão antes de codar.

### Etapa 3 — Criação de Fato (`/grill-me` de Alinhamento)
1. Implemente `projetos/<slug>/index.html` (e variações se A/B) combinando:
   - Peças validadas de `kit/` (botões ópticos/táteis, banner de cookies LGPD/ANPD, form mobile acima do teclado, header `scroll-timeline`, carrossel, checkbox, input floating, ícones multilinha).
   - Todas as regras da Camada 1 (`base/`) + sub-skill + setor + estilo + `regras-aprendidas/`.
2. Suba servidor local (`localhost`) e avance imediatamente para a **Etapa 4**.
3. Atualize os checkboxes concluídos no `PLANO.md` e qualquer decisão de negócio ajustada no `README.md`.

### Etapa 4 — Modo de Revisão & Auditoria (Antes de Reescrever ou Publicar)
1. **Auditoria Determinística (`tools/`):** Execute os scripts na pasta do projeto:
   - `node tools/audit-html.mjs projetos/<slug>/index.html`
   - `node tools/check-assets.mjs projetos/<slug>`
   - `node tools/check-client-leak.mjs projetos/<slug>`
2. **Auditoria Visual em Subagente Browser (janela isolada):**
   - Valide em **Desktop (`1440×900`)** e **Mobile (`375×812`)** conferindo: zero overflow horizontal, hierarquia de CTAs intacta, botões sem borda dupla, formulários visíveis acima do teclado e carregamento `HTTP 200` de todas as imagens.
3. **Loop Controlado & Circuit Breaker (`> 2 erros`):**
   - Se houver falhas → registre o diagnóstico exato na tabela de revisões do `PLANO.md` e devolva para a **Etapa 3**.
   - **TRAVA (`erros > 2` no mesmo ponto):** Se a IA errar **mais de 2 vezes** no mesmo problema, **PARE imediatamente**. Chame o usuário em modo `/grill-me` para ser guiada.
   - **Auto-Evolução Obrigatória:** Assim que o usuário orientar e **aprovar** a correção, localize a causa raiz e **crie uma nova regra `.md`** em `references/regras-aprendidas/00X-<slug>.md` (atualizando `references/regras-aprendidas/README.md`) para que o erro nunca mais se repita em nenhum projeto.
4. **Trava de Publicação no V4 Pages (GreatPages MCP):**
   - **Nunca** sincronize ou publique no V4 Pages sem **aprovação explícita do usuário** após ver a prévia local.
   - Após aprovado, siga [v4-pages-mcp.md](./references/base/v4-pages-mcp.md) (garantindo `conversions_lost: null`, `unresolved: 0`, retomada de Teste A/B se ativo e validação em produção).
5. **Fechamento Comunitário (Git):**
   - Pergunte ao usuário: **"Projeto finalizado? Deseja enviar eventuais novas regras, setores ou melhorias do `kit/`/`tools/` para sua branch comunitária no Git?"**
   - Se sim, execute [subskills/contribuir-git.md](./subskills/contribuir-git.md).
