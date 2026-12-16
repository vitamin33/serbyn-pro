// Builds products/kit/dist/claude-code-reliability-and-cost-kit.zip from
// products/kit/src. GUIDE.pdf is rendered from GUIDE.md with Playwright's
// chromium, the same way scripts/build-sample-report.mjs renders its HTML.
// dist/ is not under public/ on purpose: a file in public/ would be a free
// download. Uses Node built-ins, the system `zip` command and the Playwright
// that the repo already has.
// Usage: node scripts/build-kit.mjs
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'products/kit/src');
const dist = path.join(root, 'products/kit/dist');
const name = 'claude-code-reliability-and-cost-kit';
const stageRoot = path.join(dist, 'stage');
const stage = path.join(stageRoot, name);
const zipPath = path.join(dist, `${name}.zip`);

// A small markdown renderer for the syntax GUIDE.md uses: headings, paragraphs,
// bullet and numbered lists, fenced code, inline code, bold and links.
const esc = s =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LIST = /^(- |\d+\. )/;
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])(https:\/\/[^\s<)]+)/g, '$1<a href="$2">$2</a>');
  return s.replace(
    /\u0000(\d+)\u0000/g,
    (_, i) => `<code>${esc(codes[i])}</code>`,
  );
}
function render(md) {
  const out = [];
  const lines = md.split('\n');
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith('```')) {
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```'))
        buf.push(lines[i++]);
      i++;
      out.push(`<pre>${esc(buf.join('\n'))}</pre>`);
    } else if (/^#{1,3} /.test(l)) {
      const n = l.match(/^#+/)[0].length;
      out.push(`<h${n}>${inline(l.slice(n + 1))}</h${n}>`);
      i++;
    } else if (LIST.test(l)) {
      const tag = l.startsWith('- ') ? 'ul' : 'ol';
      const items = [];
      while (i < lines.length && LIST.test(lines[i])) {
        items.push(`<li>${inline(lines[i].replace(LIST, ''))}</li>`);
        i++;
      }
      out.push(`<${tag}>${items.join('')}</${tag}>`);
    } else if (l.trim() === '') {
      i++;
    } else {
      const buf = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !/^(```|#{1,3} )/.test(lines[i]) &&
        !LIST.test(lines[i])
      )
        buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    }
  }
  return out.join('\n');
}

const css = `
  @page { size: A4; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #1c1b19; font: 10pt/1.5 'Helvetica Neue', Helvetica, Arial, sans-serif; }
  h1 { font-size: 22pt; line-height: 1.2; margin: 0 0 12px; }
  h2 { font-size: 14pt; margin: 22px 0 8px; padding-bottom: 4px; border-bottom: 1.5px solid #3a564f; break-after: avoid; }
  h3 { font-size: 11pt; margin: 16px 0 6px; break-after: avoid; }
  p, li { margin: 0 0 7px; }
  ul, ol { margin: 0 0 8px; padding-left: 20px; }
  code { font: 8.6pt/1.4 Menlo, Monaco, Consolas, monospace; background: #ebe6dc; padding: 0 3px; border-radius: 2px; }
  pre { font: 7.6pt/1.4 Menlo, Monaco, Consolas, monospace; background: #f3efe6; border: 1px solid #d3ccbf; padding: 8px 10px; margin: 0 0 10px; white-space: pre-wrap; word-break: break-word; break-inside: avoid; }
  a { color: #3a564f; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }`;

fs.rmSync(stageRoot, { recursive: true, force: true });
fs.rmSync(zipPath, { force: true });
fs.mkdirSync(stage, { recursive: true });
fs.cpSync(src, stage, { recursive: true });

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Claude Code Reliability and Cost Kit: setup guide</title><style>${css}</style></head><body>${render(
  fs.readFileSync(path.join(src, 'GUIDE.md'), 'utf8'),
)}</body></html>`;
const htmlPath = path.join(stageRoot, 'guide.html');
fs.writeFileSync(htmlPath, html);

const footer = `
<div style="width:100%;font-family:Helvetica,Arial,sans-serif;font-size:7.5px;color:#6b665d;padding:0 18mm;display:flex;justify-content:space-between;">
  <span>Claude Code Reliability and Cost Kit. Setup guide.</span>
  <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
</div>`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
  await page.pdf({
    path: path.join(stage, 'GUIDE.pdf'),
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: footer,
    margin: { top: '16mm', bottom: '18mm', left: '18mm', right: '18mm' },
  });
} finally {
  await browser.close();
}
fs.rmSync(htmlPath);

// -X drops extra file attributes, -r recurses. The folder name is the zip root.
execFileSync('zip', ['-X', '-r', '-q', zipPath, name], {
  cwd: stageRoot,
  stdio: 'inherit',
});
fs.rmSync(stageRoot, { recursive: true, force: true });
console.log(`wrote ${path.relative(root, zipPath)}`);
