# Direção Estética: Varejo & Conversão Sazonal

Indicado para: **Lojas Físicas, Varejo Regional, E-commerce e Campanhas Sazonais (Black Friday, Queima de Estoque, Dia das Mães)**.

## Tokens & Princípios
- **Hierarquia comercial:** Produto, benefício e parcela/condição devem ser escaneáveis em 2 segundos. Use `tabular-nums` em todos os preços, descontos e parcelas.
- **Paleta controlada (mesmo promocional):** Defina base de alto contraste (ex.: escuro `#0D0E12` ou claro `#FFFFFF`) + **1 cor de ação principal** (ex.: vermelho promocional `#A81D18` ou verde conversão) + 1 cor de apoio semântico. Evite carnaval de 5 cores de botão na mesma dobra.
- **Geometria:** Raios consistentes (`12px` em cards externos, `8px` em botões/inputs; nunca `rounded-2xl` + sombra pesada em tudo).
- **Animações com propósito:** Selo 3D ou barra *marquee* só com movimento sutil e respeito obrigatório a `@media (prefers-reduced-motion: reduce)`.
- **Blindagem Mobile (`375×812`):** Use `clamp()` em títulos promocionais e `min-width: 0` em itens de grid para impedir qualquer vazamento horizontal.
