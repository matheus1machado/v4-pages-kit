# Protocolo Anti-Context Rot — Delegação em Subagentes

**Princípio central:** A conversa principal é um recurso nobre. Ela deve conter apenas decisões, planos curtos, código cirúrgico e comunicação com o usuário — **nunca** despejos de HTML gigante, 15 páginas de documentação ou logs verbosos de scraping.

---

## 1. Como Funcionam os Subagentes
- Cada subagente roda na **própria janela de contexto isolada**, com instruções de sistema próprias, ferramentas específicas e permissões independentes (contabilizando no mesmo limite de uso da conversa principal).
- Quando a tarefa envolve exploração pesada, a conversa principal delega via `invoke_subagent`; o subagente trabalha sozinho e devolve apenas o **resumo estruturado final**.
- **Resultado:** A conversa principal nunca se enche de páginas que nunca mais serão usadas.

---

## 2. Quando Delegar Obrigatoriamente

| Etapa | Tarefa Pesada | Subagente Ideal | O que o Subagente Deve Devolver |
| :--- | :--- | :--- | :--- |
| **Etapa 1 (Anamnese)** | Ler site atual do cliente, concorrentes ou múltiplos arquivos/briefings longos | `research` (arquivos locais/web estática) ou `browser` (site vivo/JS-rendered) | Resumo em até 25 linhas: paleta hex real, fontes, tom de voz, seções existentes, links sociais, endereço e URLs de assets |
| **Etapa 2 (Assets)** | Mapear/baixar assets públicos do site oficial ou conferir páginas existentes no painel | `browser` | Lista de URLs válidas, dimensões e status HTTP |
| **Etapa 4 (Revisão)** | Inspecionar a LP em `localhost` ou produção em Desktop (`1440×900`) e Mobile (`375×812`) | `browser` | Checklist objetivo de pass/fail: overflow horizontal, imagens quebradas, ordem mobile, alinhamento de botões, estado do formulário e screenshots de evidência |
| **Etapa 4 (Publicação)** | Fallback cirúrgico no painel `builder.mktlab.app` (ex.: clicar em Retomar A/B) | `browser` | Confirmação factual do novo status |

---

## 3. Regra de Memória Persistente (Zero Dependência do Chat)
- Todo resultado relevante retornado por um subagente **deve ser imediatamente gravado em disco** (`projetos/<slug>/PLANO.md`, `README.md` ou `DESIGN.md`).
- Se a conversa reiniciar ou crescer demais, basta ler `CLAUDE.md` + `projetos/<slug>/PLANO.md` + `README.md` + `DESIGN.md` para retomar com 100% de fidelidade e zero Context Rot.
