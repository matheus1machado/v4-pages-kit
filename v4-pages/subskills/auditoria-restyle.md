# Sub-skill: Auditoria & Restyle Anti-IA (`auditoria-restyle`)

Evolução direta da antiga skill `/restyle`. Carregada pela orquestradora `v4-pages` sempre que o usuário pedir para **auditar ou refatorar visualmente** uma LP, site, dashboard ou componente já existente para remover "cara de IA" (*AI slop*).

**Regra de ouro:** Altere **apenas** a camada visual, tipográfica, espacial, de acabamento e microcopy/formatação. **Nunca** quebre lógica, estado, props, eventos, chamadas de API ou contratos funcionais.

## 1. Os 5 Sinais Clássicos (Visão Rápida)

| # | Sinal que denuncia IA | Sintoma típico | Correção obrigatória |
|:-:|:----------------------|:---------------|:---------------------|
| **1** | **Gradiente gratuito** | Roxo→azul em header, botão, título e gráfico onde não comunica nada | Fundo neutro; **1 cor de destaque chapada** aplicada só onde há ação ou dado relevante |
| **2** | **Ícones em quadradinho pastel** | Caixinhas coloridas competindo com cada KPI | Remover quadradinhos decorativos; **o número é o protagonista** |
| **3** | **Falta de hierarquia** | Cards do mesmo tamanho e peso (*"planilha com padding"*) | **1 métrica/foco principal dominante + N secundários compactos** |
| **4** | **Tudo arredondado e flutuando** | `rounded-2xl` (16px) e `drop-shadow` em tudo | **Borda fininha (`1px`)**, raios concêntricos (`< 16px`) e **sombra só em overlays** |
| **5** | **Texto de exemplo e número sem forma** | *"Bem-vindo de volta, Jordan 👋"*, `+12,5%` genérico, números desalinhados | Informar **período real**, usar **`tabular-nums`**, dados realistas e **sparkline** |

## 2. Refatoração em 5 Passes Não-Destrutivos (Etapa 3)
1. **Tokens & Colour:** Remova gradientes decorativos; defina base neutra (regra 90/9/1) e 1 cor de destaque chapada; elimine caixinhas pastel de KPIs.
2. **Space & Hierarchy:** Reestruture o grid destacando o foco #1; elimine *card soup*; quebre a centralização total em landing pages.
3. **Type, Copy & Data:** Aplique escala modular única (`1.25` → `16, 20, 25, 31, 39px`), máx. 4–5 tamanhos, corpo `>= 16px`, `line-height` ~`1.2` em títulos / ~`1.5` no corpo, máx. 2 pesos (`400`/`600`), `tabular-nums` em números e corte clichês/travessões excessivos.
4. **Finish & Elevation:** Troque sombras de containers estáticos por borda `1px`; aplique raios concêntricos (`R_ext - border - padding`) em containers apertados e raios próprios a partir de `16px`; aplique padding óptico (`em`/`lh`/`cap`) nos botões e iluminação 4 camadas apenas no CTA primário quando couber.
5. **States, Mobile & Segurança:** Garanta `hover`, `focus-visible`, estados `loading`/`empty`/`error`, formulários mobile acima do teclado (`100dvh`, `scroll-margin-bottom`, CTA sticky) e conformidade LGPD/WCAG.

## 3. Entrega Antes × Depois
- Sempre apresente um resumo objetivo do **Antes × Depois** organizado nos 4 eixos (**Type, Colour, Space, Finish**) + lista exata de arquivos alterados.
