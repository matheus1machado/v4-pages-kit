# Regra Aprendida 001 — Nunca Usar `border: 1px solid transparent` com `inset box-shadow`

- **Problema Real:** Botões primários com iluminação tátil em 4 camadas ficaram com aparência de "borda dupla" e sombra deslocada para dentro.
- **Causa Raiz:** A classe base `.btn` declarava `border: 1px solid transparent;`, o que deslocava o `padding-box` em `1px` para dentro e fazia `inset 0 1px 0` e `inset 0 -2px 0` não encostarem na borda real do botão.
- **Regra Obrigatória:** Todo botão que utilize `inset box-shadow` (iluminação tátil) **deve declarar explicitamente `border: 0;`** (e manter o `border-radius` definido no `DESIGN.md`, inclusive `0px` em estilos editoriais).
- **Como Validar:** Conferido automaticamente pelo script `tools/audit-html.mjs` e visualmente em zoom no botão primário.
