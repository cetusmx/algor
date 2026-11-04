const fs = require('fs');
const path = require('path');

// Convierte servicios-algor.md en el HTML que generar-pdf.ps1 imprime a PDF.
// Uso: node build-html.js <ruta-de-salida.html>

const mdPath = path.join(__dirname, 'servicios-algor.md');
const htmlPath = process.argv[2] || path.join(__dirname, 'servicios-algor.html');

// Secciones (##) que deben iniciar en página nueva. Vacío = flujo natural.
const PAGE_START = /^(?!x)x/;
const md = fs.readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');

const metaValue = (label) => {
  const m = md.match(new RegExp(`^\\*\\*${label}:\\*\\*\\s*(.+)$`, 'm'));
  return m ? m[1].trim() : '';
};
const fechaAnalisis = metaValue('Fecha de análisis');
const fechaActualizacion = metaValue('Última actualización');

// ---------- inline formatting ----------
function inline(text) {
  let s = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const codeTokens = [];
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    const token = `@@CODE${codeTokens.length}@@`;
    codeTokens.push(`<code>${code}</code>`);
    return token;
  });

  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  codeTokens.forEach((html, i) => {
    s = s.replace(`@@CODE${i}@@`, html);
  });
  return s;
}

// ---------- markdown parser ----------
function parse(lines) {
  const out = [];
  let i = 0;
  let paragraph = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      out.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };

  while (i < lines.length) {
    const line = lines[i];

    if (/^```/.test(line)) {
      flushParagraph();
      const lang = line.replace(/^```/, '').trim();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      out.push(`<pre class="diagram ${lang}"><code>${buf.join('\n')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`);
      continue;
    }

    if (/^\s*$/.test(line)) {
      flushParagraph();
      i++;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      const level = heading[1].length;
      const text = heading[2];
      const extra = level === 2 && PAGE_START.test(text) ? ' class="page-start"' : '';
      out.push(`<h${level}${extra}>${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    if (/^---+\s*$/.test(line)) {
      flushParagraph();
      out.push('<hr />');
      i++;
      continue;
    }

    // blockquote
    if (/^>\s?/.test(line)) {
      flushParagraph();
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<blockquote><p>${inline(buf.join(' '))}</p></blockquote>`);
      continue;
    }

    // table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1])) {
      flushParagraph();
      const splitRow = (row) =>
        row.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
      const head = splitRow(line);
      i += 2;
      const body = [];
      while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) {
        body.push(splitRow(lines[i]));
        i++;
      }
      out.push('<div class="table-wrap"><table>');
      out.push(`<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>`);
      out.push('<tbody>');
      body.forEach((row, idx) => {
        out.push(`<tr class="${idx % 2 ? 'alt' : ''}">${row.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`);
      });
      out.push('</tbody></table></div>');
      continue;
    }

    // lists
    const bullet = line.match(/^(\s*)[-*]\s+(.*)$/);
    const ordered = line.match(/^(\s*)(\d+)\.\s+(.*)$/);
    if (bullet || ordered) {
      flushParagraph();
      const isOrdered = Boolean(ordered);
      const tag = isOrdered ? 'ol' : 'ul';
      const items = [];
      while (i < lines.length) {
        const b = lines[i].match(/^(\s*)[-*]\s+(.*)$/);
        const o = lines[i].match(/^(\s*)(\d+)\.\s+(.*)$/);
        if (isOrdered && o) {
          items.push(o[3]);
        } else if (!isOrdered && b) {
          items.push(b[2]);
        } else if (isOrdered && b) {
          // allow nested bullets inside ordered item
          const nested = [];
          while (i < lines.length && /^(\s*)[-*]\s+/.test(lines[i])) {
            nested.push(lines[i].replace(/^\s*[-*]\s+/, ''));
            i++;
          }
          items[items.length - 1] += `\n${nested.map((n) => `<li>${inline(n)}</li>`).join('')}`;
          continue;
        } else {
          break;
        }
        i++;
      }
      const html = items.map((raw) => {
        const parts = raw.split('\n');
        const first = inline(parts[0]);
        if (parts.length > 1) {
          return `<li>${first}<ul>${parts.slice(1).join('')}</ul></li>`;
        }
        return `<li>${first}</li>`;
      });
      out.push(`<${tag}>${html.join('')}</${tag}>`);
      continue;
    }

    paragraph.push(line.trim());
    i++;
  }
  flushParagraph();
  return out.join('\n');
}

// Drop the original title + metadata (cover replaces them); start at first "## "
const lines = md.split('\n');
const start = lines.findIndex((l) => /^##\s+/.test(l));
const bodyMd = lines.slice(start).join('\n');
let body = parse(bodyMd.split('\n'));

// La conclusión se presenta como página de cierre (tarjeta oscura tipo portada)
const closingMarker = '<h2>7. Conclusión</h2>';
const closingAt = body.indexOf(closingMarker);
if (closingAt >= 0) {
  body =
    body.slice(0, closingAt) +
    `<section class="closing">\n${body.slice(closingAt)}\n</section>`;
}

const toc = [];
lines.forEach((l) => {
  const m = l.match(/^(##|###)\s+(.*)$/);
  if (m) toc.push({ level: m[1].length, text: m[2] });
});

const tocHtml = toc
  .map((t) => `<li class="toc-l${t.level}">${inline(t.text)}</li>`)
  .join('');

const logo = `
<svg viewBox="10 10 170 40" class="logo" xmlns="http://www.w3.org/2000/svg" aria-label="algor">
  <polygon points="12,48 30,12 42,12 24,48" fill="#ffffff"/>
  <polygon points="38,12 50,12 68,48 56,48" fill="#FF5100"/>
  <text x="80" y="42" font-family="Manrope, Segoe UI, Arial, sans-serif" font-weight="800"
        font-size="34" letter-spacing="-1.5" fill="#ffffff">algor</text>
</svg>`;

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Catálogo de servicios de Algor</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
<style>
  @page { size: A4; margin: 17mm 16mm 16mm; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: Inter, "Segoe UI", Arial, sans-serif;
    font-size: 9.9pt;
    line-height: 1.55;
    color: #2b3038;
    background: #ffffff;
  }
  a { color: #c43f00; text-decoration: none; }

  /* ---------- Cover ---------- */
  .cover {
    position: relative;
    background: #0A0E17;
    color: #ffffff;
    padding: 18mm 16mm 16mm;
    border-radius: 2mm;
    min-height: 252mm;
    overflow: hidden;
    page-break-after: always;
  }
  .cover::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3mm;
    background: #FF5100;
  }
  .cover::after {
    content: "";
    position: absolute;
    right: -40mm; top: 60mm;
    width: 120mm; height: 120mm;
    border-radius: 50%;
    background: rgba(255, 81, 0, 0.12);
    filter: blur(18mm);
  }
  .cover .logo { display: block; width: 42mm; height: auto; margin-bottom: 44mm; position: relative; z-index: 1; }
  .cover .eyebrow {
    font-family: "JetBrains Mono", Consolas, monospace;
    font-size: 7.6pt;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #FF5100;
    margin-bottom: 6mm;
    position: relative; z-index: 1;
  }
  .cover h1 {
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-size: 34pt;
    line-height: 1.02;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0 0 6mm;
    max-width: 150mm;
    position: relative; z-index: 1;
  }
  .cover .subtitle {
    font-size: 12pt;
    line-height: 1.45;
    color: rgba(255,255,255,0.68);
    max-width: 130mm;
    margin: 0 0 14mm;
    position: relative; z-index: 1;
  }
  .cover .rule { width: 28mm; height: 1.2mm; background: #FF5100; margin-bottom: 10mm; }
  .cover .meta {
    position: relative; z-index: 1;
    display: grid;
    grid-template-columns: 34mm 1fr;
    gap: 2.2mm 6mm;
    font-size: 8.6pt;
    max-width: 135mm;
    color: rgba(255,255,255,0.85);
    border-top: 0.25mm solid rgba(255,255,255,0.16);
    padding-top: 7mm;
  }
  .cover .meta dt {
    font-family: "JetBrains Mono", Consolas, monospace;
    font-size: 6.9pt;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.45);
    padding-top: 0.8mm;
  }
  .cover .meta dd { margin: 0; }
  .cover .foot {
    position: absolute;
    left: 16mm; right: 16mm; bottom: 14mm;
    display: flex;
    justify-content: space-between;
    font-family: "JetBrains Mono", Consolas, monospace;
    font-size: 6.8pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.4);
    border-top: 0.25mm solid rgba(255,255,255,0.12);
    padding-top: 4mm;
    z-index: 1;
  }

  /* ---------- TOC ---------- */
  .toc-page { page-break-after: always; padding-top: 4mm; }
  .toc-page .kicker {
    font-family: "JetBrains Mono", Consolas, monospace;
    font-size: 7pt; letter-spacing: 0.18em; text-transform: uppercase;
    color: #FF5100; margin-bottom: 3mm;
  }
  .toc-page h2 {
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-size: 24pt; font-weight: 800; letter-spacing: -0.02em;
    color: #0A0E17; margin: 0 0 10mm; border: 0; padding: 0;
    page-break-before: avoid;
  }
  .toc { list-style: none; margin: 0; padding: 0; border-top: 0.3mm solid #e4e0d9; }
  .toc li { padding: 2.6mm 0; border-bottom: 0.25mm solid #eeeae3; color: #2b3038; }
  .toc li.toc-l2 {
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-weight: 700; font-size: 10.5pt; color: #0A0E17;
  }
  .toc li.toc-l3 {
    font-size: 8.9pt; color: #5c626b; padding-left: 8mm;
    padding-top: 1.6mm; padding-bottom: 1.6mm; border-bottom: 0;
  }

  /* ---------- Content ---------- */
  h1, h2, h3, h4 { font-family: Manrope, "Segoe UI", Arial, sans-serif; color: #0A0E17; }
  h1 { font-size: 30pt; }
  h2 {
    font-size: 19pt;
    font-weight: 800;
    letter-spacing: -0.015em;
    line-height: 1.1;
    margin: 13mm 0 5mm;
    padding-top: 4mm;
    border-top: 1.1mm solid #FF5100;
    page-break-before: auto;
    page-break-after: avoid;
  }
  h2.page-start { page-break-before: always; margin-top: 0; }
  h3 {
    font-size: 13.4pt;
    font-weight: 800;
    line-height: 1.2;
    margin: 8mm 0 3mm;
    padding-left: 3.5mm;
    border-left: 1.1mm solid #FF5100;
    page-break-after: avoid;
  }
  h4 {
    font-size: 10.2pt;
    font-weight: 800;
    margin: 6mm 0 2mm;
    page-break-after: avoid;
  }
  p { margin: 0 0 3.2mm; orphans: 3; widows: 3; }
  strong { color: #0A0E17; font-weight: 600; }
  code {
    font-family: "JetBrains Mono", Consolas, monospace;
    font-size: 8.2pt;
    background: #f4f1eb;
    border: 0.2mm solid #e6e1d7;
    border-radius: 1mm;
    padding: 0.2mm 1.2mm;
    color: #a83600;
  }
  hr { border: 0; border-top: 0.25mm solid #e8e4dc; margin: 8mm 0; }
  blockquote {
    margin: 4mm 0 5mm;
    padding: 4mm 5mm;
    background: #fff4ee;
    border-left: 1.4mm solid #FF5100;
    border-radius: 0 1.5mm 1.5mm 0;
    page-break-inside: avoid;
  }
  blockquote p { margin: 0; color: #4a3226; font-size: 10.4pt; }

  ul, ol { margin: 2mm 0 4mm; padding-left: 5.5mm; }
  li { margin: 0 0 1.4mm; padding-left: 1mm; }
  li::marker { color: #FF5100; }
  ul ul { margin-top: 1.2mm; margin-bottom: 1.2mm; }

  .table-wrap { margin: 4mm 0 6mm; page-break-inside: auto; }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.3pt;
    line-height: 1.4;
  }
  thead { display: table-header-group; }
  tr { page-break-inside: avoid; }
  th {
    background: #0A0E17;
    color: #ffffff;
    text-align: left;
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-weight: 700;
    font-size: 7.9pt;
    letter-spacing: 0.01em;
    padding: 2.4mm 2.6mm;
    border: 0.2mm solid #0A0E17;
  }
  td {
    padding: 2.2mm 2.6mm;
    border: 0.2mm solid #e3ded5;
    vertical-align: top;
    color: #3a4048;
  }
  tr.alt td { background: #faf8f4; }

  pre.diagram {
    margin: 4mm 0 6mm;
    padding: 4mm 5mm;
    background: #f7f5f0;
    border: 0.25mm solid #e3ded5;
    border-left: 1.2mm solid #FF5100;
    border-radius: 0 1.5mm 1.5mm 0;
    font-family: "JetBrains Mono", Consolas, monospace;
    font-size: 7.05pt;
    line-height: 1.45;
    white-space: pre;
    color: #2b3038;
    page-break-inside: avoid;
  }
  pre.diagram code { background: none; border: 0; padding: 0; color: inherit; font-size: inherit; }

  /* keep short closing sections together */
  .end-note { margin-top: 6mm; padding-top: 4mm; border-top: 0.3mm solid #e8e4dc; }

  /* ---------- Cierre ---------- */
  .closing {
    background: #0A0E17;
    color: #ffffff;
    border-radius: 2mm;
    padding: 20mm 17mm 16mm;
    min-height: 246mm;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    page-break-inside: avoid;
  }
  .closing::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3mm;
    background: #FF5100;
  }
  .closing::after {
    content: "";
    position: absolute;
    right: -45mm; bottom: -35mm;
    width: 110mm; height: 110mm;
    border-radius: 50%;
    background: rgba(255, 81, 0, 0.10);
    filter: blur(16mm);
  }
  .closing h2 {
    color: #ffffff;
    border-top: 0;
    padding-top: 0;
    margin: 0 0 8mm;
    font-size: 23pt;
    position: relative;
    z-index: 1;
  }
  .closing p {
    color: rgba(255, 255, 255, 0.72);
    font-size: 11.6pt;
    line-height: 1.65;
    max-width: 138mm;
    margin: 0 0 4.5mm;
    position: relative;
    z-index: 1;
  }
  .closing strong { color: #ffffff; }
  .closing blockquote {
    margin: auto 0 0;
    padding: 7mm 7mm 7mm 8mm;
    background: rgba(255, 81, 0, 0.12);
    border-left: 1.4mm solid #FF5100;
    border-radius: 0 1.5mm 1.5mm 0;
    position: relative;
    z-index: 1;
  }
  .closing blockquote p {
    margin: 0;
    color: #ffffff;
    font-family: Manrope, "Segoe UI", Arial, sans-serif;
    font-size: 16pt;
    font-weight: 700;
    line-height: 1.35;
    letter-spacing: -0.01em;
    max-width: none;
  }

  @media print {
    body { font-size: 9.9pt; }
    h2.page-start { page-break-before: always; }
  }
</style>
</head>
<body>

<section class="cover">
  ${logo}
  <div class="eyebrow">Documento de análisis · Sitio web</div>
  <h1>Catálogo de servicios</h1>
  <p class="subtitle">Oferta de servicios comunicada a los visitantes de algor.mx</p>
  <div class="rule"></div>
  <dl class="meta">
    <dt>Empresa</dt><dd>algor — Ingeniería de software</dd>
    <dt>Sitio analizado</dt><dd>https://algor.mx</dd>
    <dt>Páginas revisadas</dt><dd>Inicio, Servicios, SalesFlow y Casos</dd>
    <dt>Fecha</dt><dd>${fechaAnalisis}</dd>${fechaActualizacion ? `
    <dt>Actualizado</dt><dd>${fechaActualizacion}</dd>` : ''}
    <dt>Fuentes</dt><dd>Sitio en producción y código fuente del proyecto (<code>client/src</code>)</dd>
  </dl>
  <div class="foot">
    <span>Ingeniería de software · México</span>
    <span>contacto@algor.mx</span>
  </div>
</section>

<section class="toc-page">
  <div class="kicker">Contenido</div>
  <h2>Índice del documento</h2>
  <ul class="toc">${tocHtml}</ul>
</section>

<main>
${body}
</main>

</body>
</html>`;

fs.mkdirSync(path.dirname(htmlPath), { recursive: true });
fs.writeFileSync(htmlPath, html, 'utf8');
console.log(htmlPath);
