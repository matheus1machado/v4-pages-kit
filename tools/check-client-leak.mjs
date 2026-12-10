#!/usr/bin/env node
/**
 * V4 Pages — Client Leak Guard
 * Impede vazamento de nomes, domínios, telefones ou IDs reais de clientes
 * para arquivos comunitários (--community) ou entre projetos isolados.
 *
 * Uso:
 *   node tools/check-client-leak.mjs --community
 *   node tools/check-client-leak.mjs projetos/<slug>
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const modeArg = process.argv[2] || '--community';

// Padrões proibidos em arquivos comunitários (exemplos reais anonimizados nunca devem conter dados reais)
const COMMUNITY_PATTERNS = [
  { label: 'ID real de GTM', regex: /\bGTM-[A-Z0-9]{6,}\b/g, allow: /GTM-XXXX/i },
  { label: 'ID real de GA4', regex: /\bG-[A-Z0-9]{8,}\b/g, allow: /G-XXXX/i },
  { label: 'Telefone WhatsApp real (wa.me)', regex: /wa\.me\/55\d{10,11}/gi },
  { label: 'CNPJ real', regex: /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g },
  { label: 'Nome/domínio de cliente real conhecido', regex: /antunes\s*soares|socolchoes|s[óo]\s*colch[õo]es|soniaramalho|fvmarketing/gi },
];

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(md|html|css|js|mjs|json|yml|yaml|txt)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const findings = [];

if (modeArg === '--community') {
  const communityTargets = [
    path.join(REPO_ROOT, 'v4-pages'),
    path.join(REPO_ROOT, 'kit'),
    path.join(REPO_ROOT, 'CLAUDE.md'),
    path.join(REPO_ROOT, 'AGENTS.md'),
    path.join(REPO_ROOT, 'CONTRIBUTING.md'),
  ];

  const files = [];
  for (const t of communityTargets) {
    if (!fs.existsSync(t)) continue;
    if (fs.statSync(t).isDirectory()) walkFiles(t, files);
    else files.push(t);
  }

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(REPO_ROOT, file);
    for (const rule of COMMUNITY_PATTERNS) {
      const matches = content.match(rule.regex) || [];
      for (const m of matches) {
        if (rule.allow && rule.allow.test(m)) continue;
        findings.push(`${rel}: [${rule.label}] -> "${m}"`);
      }
    }
  }

  console.log(`=== Client Leak Guard (--community) ===`);
  console.log(`Arquivos verificados: ${files.length}`);
  console.log(`Vazamentos          : ${findings.length}`);
} else {
  const projectDir = path.resolve(modeArg);
  const files = walkFiles(projectDir);
  // Verifica contra nomes de outros projetos dentro de projetos/
  const projetosRoot = path.join(REPO_ROOT, 'projetos');
  const otherSlugs = fs.existsSync(projetosRoot)
    ? fs.readdirSync(projetosRoot, { withFileTypes: true })
        .filter((d) => d.isDirectory() && path.resolve(projetosRoot, d.name) !== projectDir)
        .map((d) => d.name)
    : [];

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(REPO_ROOT, file);
    for (const slug of otherSlugs) {
      if (slug.length >= 4 && new RegExp(`\\b${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(content)) {
        findings.push(`${rel}: possível referência a outro projeto ("${slug}")`);
      }
    }
  }

  console.log(`=== Client Leak Guard (${path.relative(REPO_ROOT, projectDir)}) ===`);
  console.log(`Arquivos verificados: ${files.length}`);
  console.log(`Vazamentos          : ${findings.length}`);
}

if (findings.length) {
  console.log('\n[ERRO — VAZAMENTO DETECTADO]');
  findings.forEach((f) => console.log(`  - ${f}`));
  process.exit(1);
}

console.log('\n[OK] Zero vazamentos de dados de clientes detectados.');
process.exit(0);
