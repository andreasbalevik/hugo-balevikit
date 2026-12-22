#!/usr/bin/env node
// Produksjonsvalidering av lokale layoutgrenser mot temaet.
// Feiler bygget når prosjektet overstyrer temaets ramme, legger <style> i maler
// eller endrer filer inne i themes/.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const layoutsDir = join(root, 'layouts');
const themeDir = join(root, 'themes', 'balevikit-tailwindcss-hugo-theme');
const violations = [];

const forbiddenExact = new Set([
  'layouts/baseof.html',
  'layouts/_default/baseof.html',
  'layouts/index.baseof.html',
  'layouts/partials/header.html',
  'layouts/partials/footer.html',
  'layouts/partials/layout/header.html',
  'layouts/partials/layout/footer.html',
  'layouts/partials/utils/js.html',
]);

const forbiddenBasenames = new Set(['baseof.html', 'header.html', 'footer.html']);

function toPosix(filePath) {
  return filePath.split(sep).join('/');
}

function walk(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function git(args, cwd = root) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

if (existsSync(layoutsDir)) {
  for (const file of walk(layoutsDir)) {
    const rel = toPosix(relative(root, file));
    const base = rel.slice(rel.lastIndexOf('/') + 1);

    if (forbiddenExact.has(rel) || forbiddenBasenames.has(base)) {
      violations.push(
        `${rel}: lokal overstyring av temaets ramme er ikke tillatt. Bruk temaets baseof, header, footer og utils/js.html.`,
      );
    }

    if (!rel.endsWith('.html')) continue;

    const source = readFileSync(file, 'utf8');
    const styleMatch = source.match(/<style\b/i);
    if (styleMatch) {
      const line = source.slice(0, styleMatch.index).split('\n').length;
      violations.push(
        `${rel}:${line}: <style> i maler er ikke tillatt. Legg lokale unntak i assets/css/custom.css.`,
      );
    }
  }
}

if (!existsSync(themeDir) || !statSync(themeDir).isDirectory()) {
  violations.push(
    'themes/balevikit-tailwindcss-hugo-theme mangler. Kjør git submodule update --init.',
  );
} else {
  try {
    const dirty = git(['status', '--porcelain'], themeDir).trim();
    if (dirty) {
      violations.push(
        `themes/balevikit-tailwindcss-hugo-theme har lokale endringer. Ikke rediger filer inne i themes/:\n${dirty}`,
      );
    }
  } catch (error) {
    violations.push(
      `Kunne ikke kontrollere themes/ med git: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

if (violations.length > 0) {
  console.error(`check-boundaries: ${violations.length} brudd\n`);
  for (const violation of violations) console.error(`- ${violation}`);
  process.exit(1);
}

console.log('check-boundaries: ok');
