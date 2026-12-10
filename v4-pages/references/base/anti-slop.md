# Anti-Slop — Metodologia dos 4 Eixos, 5 Sinais & Escala Tipográfica

Referência obrigatória da Camada 1 para eliminar estética genérica de IA (*AI slop*) em Landing Pages, Sites Institucionais, Dashboards e Apps.

---

## 1. Os 4 Eixos (Decisão Intencional vs. Default de IA)

### Eixo 1: Type (Tipografia — As 5 Regras UX Engine)
1. **Uma razão única (ex.: `1.25` — Major Third):** Multiplique a partir de `16px`: `16px → 20px → 25px → 31px → 39px`.
2. **Máximo de 4 a 5 tamanhos por tela:** Dois tamanhos separados por `1px` (`15px` vs `16px`) parecem erro, não hierarquia.
3. **Corpo começa em `16px` na web:** Menor que `16px` (`12px–14px`) é reservado para labels, badges e captions — nunca parágrafos.
4. **`line-height` encolhe conforme o tamanho cresce:** `~1.5` para corpo (`p`) e `~1.2` para títulos (`h1`/`h2`), ou `1.05–1.15` em display/KPIs grandes.
5. **Máximo de 2 pesos (`400` Regular e `600` Semibold):** Tamanho + 2 pesos já carregam toda a hierarquia.
- **Algarismos tabulares (`tabular-nums`):** Obrigatório em KPIs, preços, parcelas, deltas e colunas numéricas de tabelas (`font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1;`). Prefira fontes com suporte OpenType `tnum` (`Inter`, `Geist`, `IBM Plex Sans`, `Source Sans 3`, `JetBrains Mono`).

### Eixo 2: Colour (Cor — Regra 90 / 9 / 1)
- **90% neutros** (canvas, superfícies, texto, bordas sutis), **9% contraste de leitura e hierarquia**, **1% cor de destaque intencional**.
- **Proibido gradiente gratuito** (roxo→azul em headers, cards, gráficos ou palavras soltas).
- **Semântica estrita:** Verde para positivo/sucesso, vermelho para erro/destrutivo, âmbar para alerta — nunca arco-íris decorativo em caixinhas pastel de ícones.
- **Acessibilidade WCAG AA:** `>= 4.5:1` em texto normal, `>= 3:1` em texto grande e ícones funcionais. Nunca comunique estado apenas por cor.

### Eixo 3: Space (Espaço, Densidade e Fluxo)
- **Escala matemática única:** Base `4px` ou `8px` (`4, 8, 12, 16, 24, 32, 48, 64px`).
- **Fim do *Card Soup*:** Não coloque cards com borda dentro de outros cards com borda; use divisórias finas `1px` e espaço negativo.
- **Hierarquia assimétrica:** 1 foco/métrica principal dominante + elementos secundários subordinados. Quebre a centralização total em landing pages.

### Eixo 4: Finish (Bordas, Raios Concêntricos e Elevação)
- **Raios concêntricos em containers apertados (`< 16px` de distância):** Subtraia também a borda:
  `inner-radius = max(0, outer-radius - border - padding)` (ex.: `12px - 1px - 4px = 7px`).
- **Quando NÃO usar a fórmula (`>= 16px` de distância):** Em modais/dialogs com padding `>= 16px`, a fórmula consome o raio (`16 - 16 = 0px`). Deixe inputs (`8px`) e botões (`6px`) manterem seus próprios raios consistentes (ou `0px` se o estilo for Editorial Minimalista).
- **Hierarquia de Elevação (Z-Axis):**
  - Nível 0 (Canvas) e Nível 1 (Cards/Painéis estáticos): **`box-shadow: none`**, diferenciados por contraste tonal sutil + borda `1px`.
  - Nível 3 (Overlays flutuantes: dropdowns, popovers, modais, tooltips, botão flutuante WhatsApp): `box-shadow` em 2 camadas (contato + ambiente difuso).

---

## 2. Os 5 Sinais que Denunciam um Site / LP Feito por IA (Proibidos)
1. **Paleta roxo→azul padrão** sem ligação com a marca.
2. **Tudo centralizado (`text-align: center`)** — hero, títulos, cards e rodapé no mesmo eixo sem quebra editorial.
3. **Frequência anormal de travessões (`—` / em-dash)** na copy e nos depoimentos.
4. **Uma palavra isolada da headline em texto gradiente** (*"mais rápido"*, *"faster"*, *"smarter"*).
5. **Excesso de *eyebrow labels*** em caixa alta acima de **todo** título grande (`FEATURES`, `HOW IT WORKS`, `TRUSTED BY TEAMS`).

---

## 3. Os 5 Sinais do Dashboard com Cara de IA (Proibidos)
1. **Gradiente gratuito** em header, botão, título e área de gráfico → trocar por base neutra + 1 acento sólido.
2. **Ícones em quadradinho pastel** competindo com números → remover caixinhas; o número é o protagonista.
3. **Falta de hierarquia** (4 cards idênticos = "planilha com padding") → 1 KPI protagonista grande + N secundários compactos.
4. **`rounded-2xl` e `drop-shadow` em tudo** → borda `1px`, raios concêntricos e sombra apenas em overlays.
5. **Saudação clichê e números sem forma** (*"Bem-vindo de volta, Jordan 👋"*, `+12,5%` sem período) → explicitar período real (`vs. julho`), `tabular-nums`, sparklines SVG limpas (sem eixos/grid) e dados realistas.

---

## 4. Completude de Estados (`ux-states`) & Copy Anti-Slop
- Sempre tratar `loading` (skeleton fiel), `empty` (causa + próxima ação), `error` (causa + retry), `hover`, `active` e `focus-visible`.
- Banir termos clichês (*"Revolucione"*, *"Potencialize"*, *"Desbloqueie o próximo nível"*), nomes fictícios de LLM (*Jordan, Elena Vance, Sarah Chen, Acme Corp*) e emojis decorativos em headers.
