#!/usr/bin/env node
/**
 * V4 Pages — Validador de Assets Locais (Etapa 4)
 * Verifica se todas as imagens/arquivos locais referenciados no index.html existem
 * e sinaliza arquivos pesados (> 500 KB).
 *
 * Uso: node tools/check-assets.mjs <pasta-do-projeto>
 */

import fs from 'node:fs';
import path from 'node:path';

const projectDir = process.argv[2];
if (!projectDir) {
  console.error('Uso: node tools/check-assets.mjs <pasta-do-projeto>');
  process.exit(1);
}

const root = path.resolve(projectDir);
const indexPath = path.join(root, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error(`index.html não encontrado em ${root}`);
  process.exit(1);
}

const html = fs.readFileSync(indexPath, 'utf8');
const refs = new Set();

for (const m of html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)) refs.add(m[1]);
for (const m of html.matchAll(/url\(["']?([^"')]+)["']?\)/gi)) refs.add(m[1]);

const missing = [];
const heavy = [];
let checked = 0;

for (const raw of refs) {
  const ref = raw.split('?')[0].split('#')[0].trim();
  if (!ref || /^(https?:|data:|mailto:|tel:|javascript:|#)/i.test(ref)) continue;
  const assetPath = path.resolve(root, ref);
  checked++;
  if (!fs.existsSync(assetPath)) {
    missing.push(ref);
  } else {
    const kb = Math.round(fs.statSync(assetPath).size / 1024);
    if (kb > 500) heavy.push(`${ref} (${kb} KB)`);
  }
}

console.log(`=== Check Assets: ${root} ===`);
console.log(`Assets locais verificados: ${checked}`);
console.log(`Ausentes                 : ${missing.length}`);
console.log(`Pesados (> 500 KB)       : ${heavy.length}`);

if (missing.length) {
  console.log('\n[ERRO — ASSETS AUSENTES]');
  missing.forEach((m) => console.log(`  - ${m}`));
}
if (heavy.length) {
  console.log('\n[AVISO — ASSETS PESADOS]');
  heavy.forEach((h) => console.log(`  - ${h}`));
}

process.exit(missing.length > 0 ? 1 : 0);
