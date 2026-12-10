#!/usr/bin/env node
/**
 * V4 Pages — Empacotador ZIP Limpo para Upload no GreatPages / V4 Pages
 * Exclui arquivos internos de documentação (PLANO.md, README.md, DESIGN.md).
 *
 * Uso: node tools/package-zip.mjs <pasta-do-projeto> [saida.zip]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';

const projectDir = process.argv[2];
if (!projectDir) {
  console.error('Uso: node tools/package-zip.mjs <pasta-do-projeto> [saida.zip]');
  process.exit(1);
}

const srcRoot = path.resolve(projectDir);
if (!fs.existsSync(path.join(srcRoot, 'index.html'))) {
  console.error(`index.html não encontrado em ${srcRoot}`);
  process.exit(1);
}

const slug = path.basename(srcRoot);
const outZip = path.resolve(process.argv[3] || path.join(path.dirname(srcRoot), `${slug}.zip`));
const EXCLUDE = new Set(['PLANO.md', 'README.md', 'DESIGN.md', '.DS_Store', 'Thumbs.db']);

const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'v4pages-zip-'));
try {
  for (const entry of fs.readdirSync(srcRoot)) {
    if (EXCLUDE.has(entry) || entry.endsWith('.zip')) continue;
    fs.cpSync(path.join(srcRoot, entry), path.join(staging, entry), { recursive: true });
  }
  if (fs.existsSync(outZip)) fs.unlinkSync(outZip);

  if (process.platform === 'win32') {
    execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${staging}\\*' -DestinationPath '${outZip}' -Force"`, { stdio: 'inherit' });
  } else {
    execSync(`cd "${staging}" && zip -r "${outZip}" .`, { stdio: 'inherit' });
  }
  const kb = Math.round(fs.statSync(outZip).size / 1024);
  console.log(`[OK] ZIP gerado: ${outZip} (${kb} KB)`);
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
