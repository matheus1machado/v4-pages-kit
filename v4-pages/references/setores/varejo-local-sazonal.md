# Perfil de Setor (Arquétipo Anonimizado): Varejo, Local Business & Sazonal (Black Friday)

> **Client Leak Guard:** Este arquétipo foi destilado de campanhas reais de varejo físico/local em Black Friday. **Nunca** copie nomes de lojas, produtos específicos, preços, telefones, endereços ou IDs de tracking de outros clientes — utilize apenas a arquitetura de oferta, UX mobile e checklist de conversão.

---

## 1. Regras de Negócio & Conversão (Varejo / Loja Física / Sazonal)
- **Oferta e condição comercial cristalinas:** Destaque imediatamente benefício principal, parcelamento/crediário, prazo da campanha sazonal e diferencial local (ex.: entrega rápida na região, pronta-entrega, retirada em loja física).
- **WhatsApp como canal central de fechamento:** Todos os botões de WhatsApp devem levar mensagem pré-preenchida contextualizada (ex.: produto/categoria clicada) e estar prontos para rastreamento via **GTM + Watson** com captura de UTMs.
- **Elementos de campanha sazonal (quando aprovados na Anamnese):**
  - Barra superior (*marquee* suave, acessível com `prefers-reduced-motion`) comunicando condições da campanha.
  - Selo visual 3D/destaque de campanha com micro-animação contínua sutil ("respiração"/flutuação leve sem poluir a leitura).
  - Carrossel de produtos/ofertas com navegação clara (setas funcionais + `scroll-snap` no mobile) e manutenção simples de catálogo.

---

## 2. Arquitetura de Copy & Seções Recomendada
1. **Barra de Campanha + Hero Promocional:** Promessa direta + selo de campanha + CTA principal de alto contraste (ex.: *Ver Ofertas* ou *Falar no WhatsApp*).
2. **Vitrine / Carrossel de Ofertas:** Cards com foto real do produto, nome, condição/parcela em `tabular-nums` e botão direto de cotação/WhatsApp.
3. **Condições Especiais / Crediário / Pagamento:** Card de destaque com tipografia responsiva testada em `375×812` (**Regra Aprendida `004`:** zero overflow ou texto vazando no mobile).
4. **Prova Social & Loja Física:** Endereço real, horário de funcionamento, mapa/como chegar, avaliações reais e atendimento regional.
5. **FAQ Rápido & Rodapé:** Dúvidas de entrega/garantia/troca, Banner de Cookies LGPD/ANPD (`Aceitar tudo` + `Apenas obrigatórios`), Política de Privacidade e Favicon.

---

## 3. Direção Visual & Cuidados Técnicos
- Estilo padrão sugerido: [varejo-conversao.md](../estilos/varejo-conversao.md).
- Mesmo em Black Friday (preto/vermelho/dourado), mantenha **contraste WCAG AA (`>= 4.5:1`)** em preços, parcelas e botões, e nunca caia em gradiente neon roxo-azul de IA.
- Teste obrigatório em **Mobile (`375×812`)** para garantir que nenhum card promocional ou preço quebre/vaze a largura da tela.
