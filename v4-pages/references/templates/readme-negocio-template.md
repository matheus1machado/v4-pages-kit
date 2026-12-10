# README.md — Regras de Negócio & Decisões (`<Nome do Projeto>`)

> **Documento paralelo obrigatório.** Registra todas as decisões de negócio, compliance, tracking e IDs operacionais deste projeto para evitar Context Rot entre sessões. **Este arquivo mora em `projetos/<slug>/` e nunca sobe para o Git comunitário.**

## 1. Contexto do Projeto
- **Cliente / Marca:** `<Nome>`
- **Setor / Nicho:** `<Setor>`
- **Tipo de Entrega:** `[LP de Conversão | Site Institucional | Teste A/B | Restyle]`
- **Objetivo Principal (KPI):** `<Ex.: Leads qualificados no formulário + cliques no WhatsApp>`
- **Público-Alvo:** `<Perfil>`
- **Proposta de Valor / Oferta:** `<Resumo direto>`

## 2. Hierarquia de CTAs (Travada — Não Inverter)
- **CTA #1 (Primário):** `<Texto exato>` → `<Destino: #formulario / URL / WhatsApp>`
- **CTA #2 (Secundário):** `<Texto exato>` → `<Destino>`
- **Ordem Mobile (`375×812`):** `<Ex.: Formulário acima de Endereço/WhatsApp>`

## 3. Compliance, Restrições Legais & Vetos
- **Normas aplicáveis:** `<Ex.: LGPD + OAB Provimento 205/2021 / ANPD Cookies>`
- **Vetos explícitos do cliente:** `<Ex.: Sem fotos de rosto; sem promessas de resultado; sem pílulas>`
- **Política de Privacidade / Termos:** `<URL>`

## 4. Tracking & IDs no V4 Pages (GreatPages)
- **Projeto V4 Pages ID:** `<ID>`
- **Página ID / Tipo:** `<ID>` (`html` / `default`)
- **Teste A/B ID & Variações:** `<ID>` (Var A: `<ID>`, Var B: `<ID>`)
- **URL Pública:** `<https://...>`
- **GTM / GA4 / Meta Pixel / Watson:** `<IDs reais apenas aqui, nunca na skill>`

## 5. Registro Cronológico de Decisões de Negócio
| Data | Decisão Tomada | Motivo / Origem |
| :--- | :--- | :--- |
| `YYYY-MM-DD` | `<Ex.: Escolhida paleta editorial sem gradiente>` | `<Alinhado na Etapa 1 / Anamnese>` |
