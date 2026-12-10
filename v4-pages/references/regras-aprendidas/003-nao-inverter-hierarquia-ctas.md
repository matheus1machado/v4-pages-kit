# Regra Aprendida 003 — Nunca Inverter a Hierarquia de CTAs em Revisões

- **Problema Real:** Durante uma rodada de ajustes no Hero, a IA trocou o texto/destino do botão primário pelo do botão secundário (invertendo Formulário/Triagem com WhatsApp).
- **Causa Raiz:** Ausência de contrato explícito da hierarquia de CTAs no documento de negócio antes da refatoração.
- **Regra Obrigatória:** Toda LP deve travar no `projetos/<slug>/README.md` (seção *Hierarquia de CTAs*) qual é exatamente o **CTA #1** e qual é o **CTA #2** (texto + destino). Em qualquer edição na Etapa 3/4, conferir o Hero contra esse contrato antes de validar.
- **Como Validar:** Checklist da Etapa 4 + inspeção visual do Hero no subagente `browser`.
