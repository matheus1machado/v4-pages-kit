#!/usr/bin/env node
/**
 * V4 Pages — Auto-Instalador Multi-IA & Verificador de Git
 * Detecta automaticamente Antigravity, Claude Code e Codex CLI, cria junctions/symlinks
 * para <repo>/v4-pages e gera pacote pronto para ChatGPT Web em dist/chatgpt/.
 *
 * Uso:
 *   node tools/setup-env.mjs
 *   node tools/setup-env.mjs --chatgpt
 *   node tools/setup-env.mjs --all
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const SKILL_SRC = path.join(REPO_ROOT, 'v4-pages');
const HOME = os.homedir();
const IS_WIN = process.platform === 'win32';
const ARGS = new Set(process.argv.slice(2));

const TARGETS = [
  {
    name: 'Antigravity',
    detectDir: path.join(HOME, '.gemini'),
    skillsRoot: path.join(HOME, '.gemini', 'config', 'skills'),
    dest: path.join(HOME, '.gemini', 'config', 'skills', 'v4-pages'),
  },
  {
    name: 'Claude Code',
    detectDir: path.join(HOME, '.claude'),
    skillsRoot: path.join(HOME, '.claude', 'skills'),
    dest: path.join(HOME, '.claude', 'skills', 'v4-pages'),
  },
  {
    name: 'Codex CLI',
    detectDir: path.join(HOME, '.codex'),
    skillsRoot: path.join(HOME, '.codex', 'skills'),
    dest: path.join(HOME, '.codex', 'skills', 'v4-pages'),
  },
];

function linkSkill(target) {
  fs.mkdirSync(target.skillsRoot, { recursive: true });
  let stat = null;
  try {
    stat = fs.lstatSync(target.dest);
  } catch {
    stat = null;
  }
  if (stat) {
    if (stat.isSymbolicLink()) {
      const current = path.resolve(fs.readlinkSync(target.dest));
      if (current.toLowerCase() === SKILL_SRC.toLowerCase() && fs.existsSync(target.dest)) {
        console.log(`  [OK] ${target.name}: symlink já apontando para ${SKILL_SRC}`);
        return;
      }
      fs.unlinkSync(target.dest);
    } else {
      console.log(`  [AVISO] ${target.name}: pasta física já existe em ${target.dest}. Remova/faça backup se quiser substituir por symlink.`);
      return;
    }
  }
  const type = IS_WIN ? 'junction' : 'dir';
  fs.symlinkSync(SKILL_SRC, target.dest, type);
  console.log(`  [INSTALADO] ${target.name}: ${target.dest} -> ${SKILL_SRC}`);
}

function walkMarkdown(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, list);
    else if (entry.name.endsWith('.md')) list.push(full);
  }
  return list;
}

function buildChatGPTBundle() {
  const outDir = path.join(REPO_ROOT, 'dist', 'chatgpt');
  fs.mkdirSync(outDir, { recursive: true });

  const instructions = [
    'Você é o agente V4 Pages (Criação, Restyle Anti-IA e Publicação de LPs e Sites).',
    'Siga estritamente o arquivo v4-pages-knowledge.md anexado neste Projeto/GPT:',
    '1. Opere sempre em 4 etapas em modo /grill-me (Anamnese -> Assets & DESIGN.md -> Criação -> Revisão).',
    '2. Mantenha PLANO.md (checklists + log de erros) e README.md (decisões de negócio) atualizados em todas as etapas.',
    '3. Circuit Breaker: se errar mais de 2 vezes no mesmo ponto, pare, peça direção ao usuário e registre nova regra aprendida.',
    '4. Nunca replique nomes, telefones, endereços, domínios ou IDs de clientes entre projetos (Client Leak Guard).',
    '5. Aplique sempre anti-slop (escala 1.25, máx. 4-5 tamanhos, corpo >= 16px, 2 pesos 400/600), botões ópticos (em/lh/cap), formulários mobile acima do teclado e banner LGPD com 2 botões (Aceitar tudo + Apenas obrigatórios).',
  ].join('\n');

  fs.writeFileSync(path.join(outDir, 'INSTRUCTIONS.txt'), instructions, 'utf8');

  const mdFiles = [
    path.join(REPO_ROOT, 'CLAUDE.md'),
    ...walkMarkdown(SKILL_SRC).sort(),
  ].filter((f) => fs.existsSync(f));

  const bundle = mdFiles
    .map((file) => {
      const rel = path.relative(REPO_ROOT, file).replace(/\\/g, '/');
      const content = fs.readFileSync(file, 'utf8');
      return `\n\n<!-- ===== FILE: ${rel} ===== -->\n\n${content.trim()}\n`;
    })
    .join('\n');

  fs.writeFileSync(path.join(outDir, 'v4-pages-knowledge.md'), bundle.trim() + '\n', 'utf8');
  console.log(`  [CHATGPT] Pacote gerado em ${outDir}`);
  console.log('            -> Cole INSTRUCTIONS.txt nas instruções do ChatGPT Project/GPT');
  console.log('            -> Faça upload de v4-pages-knowledge.md na aba Files/Knowledge');
}

function checkGit() {
  console.log('\n[Git] Verificando ambiente comunitário:');
  try {
    const version = execSync('git --version', { encoding: 'utf8' }).trim();
    console.log(`  [OK] ${version}`);
  } catch {
    console.log('  [FALTANDO] Git não instalado. Windows: winget install --id Git.Git -e --source winget | macOS: brew install git');
    return;
  }
  const safeGet = (cmd) => {
    try { return execSync(cmd, { encoding: 'utf8', cwd: REPO_ROOT }).trim(); } catch { return ''; }
  };
  const name = safeGet('git config --global user.name');
  const email = safeGet('git config --global user.email');
  console.log(`  user.name : ${name || '(não configurado — rode: git config --global user.name "Seu Nome")'}`);
  console.log(`  user.email: ${email || '(não configurado — rode: git config --global user.email "seu@email.com")'}`);
}

console.log('=== V4 Pages — Auto-Instalador Multi-IA ===');
if (!fs.existsSync(SKILL_SRC)) {
  console.error(`ERRO: Pasta da skill não encontrada em ${SKILL_SRC}`);
  process.exit(1);
}

let linked = 0;
for (const target of TARGETS) {
  if (ARGS.has('--all') || fs.existsSync(target.detectDir)) {
    linkSkill(target);
    linked++;
  } else {
    console.log(`  [PULADO] ${target.name} não detectado (${target.detectDir})`);
  }
}

if (linked === 0) {
  console.log('  [AVISO] Nenhum agente local detectado automaticamente. Use --all ou --chatgpt.');
}

if (ARGS.has('--chatgpt') || ARGS.has('--all')) {
  console.log('\n[ChatGPT Web] Gerando pacote de conhecimento...');
  buildChatGPTBundle();
}

checkGit();
console.log('\nConcluído!');
