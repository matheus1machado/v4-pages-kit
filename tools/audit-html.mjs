#!/usr/bin/env node
/**
 * V4 Pages — Auditor Determinístico de HTML/CSS (Etapa 4)
 * Uso: node tools/audit-html.mjs <caminho/para/index.html>
 */

import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2];
if (!target) {
  console.error('Uso: node tools/audit-html.mjs <caminho/para/index.html>');
  process.exit(1);
}

const fullPath = path.resolve(target);
if (!fs.existsSync(fullPath)) {
  console.error(`Arquivo não encontrado: ${fullPath}`);
  process.exit(1);
}

const html = fs.readFileSync(fullPath, 'utf8');
const errors = [];
const warnings = [];

// 1. Semântica & SEO
if (!/<html[^>]*lang=["']pt-BR["']/i.test(html)) warnings.push('Falta lang="pt-BR" na tag <html>.');
if (!/<title>[^<]+<\/title>/i.test(html)) errors.push('Tag <title> ausente ou vazia.');
if (!/<meta[^>]*name=["']description["'][^>]*content=["'][^"']+["']/i.test(html)) warnings.push('Meta description ausente.');
if (!/<link[^>]*rel=["'][^"']*icon[^"']*["']/i.test(html)) warnings.push('Favicon (<link rel="icon">) não encontrado.');

const h1Matches = html.match(/<h1\b/gi) || [];
if (h1Matches.length === 0) errors.push('Nenhum <h1> encontrado na página.');
if (h1Matches.length > 1) warnings.push(`Encontrados ${h1Matches.length} <h1> (recomendado exatamente 1 por página).`);

// 2. Mobile Keyboard UX
if (!/interactive-widget\s*=\s*resizes-content/i.test(html)) {
  warnings.push('Viewport sem interactive-widget=resizes-content (recomendado para formulários mobile acima do teclado).');
}

// 3. Segurança & Acessibilidade
const blankLinks = html.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || [];
for (const tag of blankLinks) {
  if (!/rel=["'][^"']*noopener[^"']*["']/i.test(tag)) {
    errors.push(`Link target="_blank" sem rel="noopener noreferrer": ${tag.slice(0, 90)}`);
  }
}

const imgsWithoutAlt = (html.match(/<img\b(?![^>]*\balt=)[^>]*>/gi) || []);
if (imgsWithoutAlt.length > 0) {
  errors.push(`${imgsWithoutAlt.length} imagem(ns) <img> sem atributo alt.`);
}

if (/src=["']http:\/\//i.test(html)) {
  errors.push('Detectado asset com http:// inseguro (risco de mixed content em HTTPS).');
}

// 4. Regra Aprendida 001: inset box-shadow + border: 1px solid transparent
if (/border\s*:\s*1px\s+solid\s+transparent/i.test(html) && /box-shadow\s*:[^;]*inset/i.test(html)) {
  warnings.push('Regra 001: Detectado "border: 1px solid transparent" junto com "inset box-shadow" — confira se o botão tátil usa border: 0.');
}

// 5. Botões Ópticos
if (!/1lh\s*-\s*1cap/i.test(html)) {
  warnings.push('Padding óptico (1lh - 1cap) não detectado no HTML/CSS inline — verifique se os botões seguem a fórmula óptica.');
}

// 6. LGPD Cookies (2 opções)
if (/cookie/i.test(html)) {
  const hasEssential = /obrigat[óo]rio|essencia/i.test(html);
  const hasAcceptAll = /aceitar\s+tudo|aceitar\s+todos/i.test(html);
  if (!hasEssential || !hasAcceptAll) {
    warnings.push('Banner de cookies detectado, mas confirme se oferece ambos: "Aceitar tudo" e "Apenas obrigatórios" (LGPD/ANPD).');
  }
} else {
  warnings.push('Nenhum banner de cookies LGPD/ANPD detectado (use kit/cookie-banner-lgpd.html se houver tracking).');
}

// 7. Anti-Slop Clichês
const cliches = ['Bem-vindo de volta, Jordan', 'Elena Vance', 'Sarah Chen', 'Acme Corp'];
for (const c of cliches) {
  if (html.toLowerCase().includes(c.toLowerCase())) {
    errors.push(`Clichê de IA encontrado no texto: "${c}".`);
  }
}

console.log(`=== Audit HTML: ${path.relative(process.cwd(), fullPath)} ===`);
console.log(`Erros  : ${errors.length}`);
console.log(`Avisos : ${warnings.length}`);
if (errors.length) {
  console.log('\n[ERROS BLOQUEANTES]');
  errors.forEach((e, i) => console.log(`  ${i + 1}. ${e}`));
}
if (warnings.length) {
  console.log('\n[AVISOS PARA REVISAR]');
  warnings.forEach((w, i) => console.log(`  ${i + 1}. ${w}`));
}
if (!errors.length && !warnings.length) {
  console.log('\n[PASSOU 100%] Nenhum erro ou aviso encontrado.');
}

process.exit(errors.length > 0 ? 1 : 0);
