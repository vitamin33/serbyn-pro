// Renders content/sample-report/sample-audit-report.html to
// public/sample-audit-report.pdf with Playwright's chromium.
// Usage: node scripts/build-sample-report.mjs
import { chromium } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'content/sample-report/sample-audit-report.html');
const out = path.join(root, 'public/sample-audit-report.pdf');

const footer = `
<div style="width:100%;font-family:Helvetica,Arial,sans-serif;font-size:7.5px;color:#6b665d;padding:0 18mm;display:flex;justify-content:space-between;">
  <span>Sample report. Audit of the author's own pipeline. Client reports follow the same structure.</span>
  <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
</div>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(src).href, { waitUntil: 'load' });
  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: footer,
    margin: { top: '16mm', bottom: '18mm', left: '18mm', right: '18mm' },
  });
  console.log(`wrote ${path.relative(root, out)}`);
} finally {
  await browser.close();
}
