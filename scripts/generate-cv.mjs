// Génère les CV PDF (A4, une page) servis dans public/cv/, en FR et EN, à partir
// de scripts/cv/content.mjs. Réutilise le Chromium de Playwright, comme
// generate-og.mjs : le CV devient reproductible depuis le code.
// Usage : npm run cv            (PDF)
//         npm run cv -- --png   (PDF + aperçu PNG dans test-results/cv/)
import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fr, en } from "./cv/content.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "cv");
const previewDir = path.join(root, "test-results", "cv");
const withPng = process.argv.includes("--png");

const C = { navy: "#1f3a5f", teal: "#127b83", band: "#d3e4f2", section: "#e2ecf6", text: "#1a1a1a", muted: "#6b7280" };

const fontFile = (f) => path.join(root, "node_modules/@fontsource/lato/files", f);
const fonts = await Promise.all(
  [["400", "normal"], ["400", "italic"], ["700", "normal"], ["700", "italic"]].map(async ([w, s]) => {
    const data = (await readFile(fontFile(`lato-latin-${w}-${s}.woff2`))).toString("base64");
    return `@font-face{font-family:Lato;font-weight:${w};font-style:${s};src:url(data:font/woff2;base64,${data}) format("woff2")}`;
  }),
);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const a = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`;
const dot = `<span class="dot">●</span>`;

function entry({ title, org, date, bullets, link }) {
  const items = bullets.map((b) => `<li>${esc(b)}</li>`).join("");
  const repo = link ? `<div class="repo">${a(link.href, link.label)}</div>` : "";
  return `<div class="entry"><div class="head"><span class="t">${esc(title)}</span> <span class="org">${esc(org)}</span><span class="date">${esc(date)}</span></div>${repo}${items ? `<ul>${items}</ul>` : ""}</div>`;
}
const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;

function html(cv) {
  const id = cv.identity;
  return `<!doctype html><html lang="${cv.lang}"><head><meta charset="utf-8"><title>${esc(cv.title)}</title><style>
  ${fonts.join("\n")}
  @page{size:A4;margin:0}
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:Lato,sans-serif;font-size:9pt;line-height:1.3;color:${C.text};width:210mm}
  a{color:inherit}
  header{background:${C.band};border-bottom:5px solid ${C.teal};text-align:center;padding:7mm 15mm 3.5mm}
  h1{font-size:25pt;line-height:1.05;color:${C.navy};font-weight:700}
  h1 span{color:${C.teal}}
  .role{color:${C.teal};font-weight:700;font-size:12pt;letter-spacing:2px;margin-top:1.2mm}
  .contact{color:${C.navy};font-size:9pt;margin-top:.4mm}
  .contact a{color:${C.navy}}
  .dot{color:${C.teal};font-size:6.5pt;margin:0 1.6mm;vertical-align:1px}
  .avail{color:${C.muted};font-style:italic;font-size:8.8pt}
  .avail .sep{margin:0 2mm;font-style:normal}
  main{padding:2.6mm 14mm 0}
  .stack{text-align:center;margin-bottom:1.6mm}
  .stack b{color:${C.teal}}
  section{margin-bottom:1mm}
  h2{background:${C.section};border-left:5px solid ${C.teal};color:${C.navy};font-size:10.6pt;font-weight:700;
     letter-spacing:3px;text-transform:uppercase;padding:.8mm 3mm;margin-bottom:1.1mm}
  p.profile{text-align:justify}
  table{border-collapse:collapse}
  td{padding:0 0 .15mm;vertical-align:top}
  td.k{color:${C.teal};font-weight:700;width:38mm}
  .entry{margin-bottom:.6mm}
  .head{display:flex;align-items:baseline;gap:1.6mm}
  .t{color:${C.navy};font-weight:700}
  .org{color:${C.teal};font-style:italic}
  .date{margin-left:auto;color:${C.muted};font-style:italic;white-space:nowrap;padding-left:3mm}
  .repo{font-size:8.4pt;color:${C.muted};margin-top:-.3mm}
  ul{list-style:disc;padding-left:5.5mm}
  li::marker{color:${C.teal};font-size:1.15em}
  .langs b{color:${C.text}}
  .langs .sep{margin:0 2.5mm;color:${C.muted}}
  </style></head><body>
  <header>
    <h1>${esc(id.firstName)} <span>${esc(id.lastName)}</span></h1>
    <div class="role">${esc(cv.role)}</div>
    <div class="contact">${a(`mailto:${id.email}`, id.email)}${dot}${a(id.phoneHref, id.phone)}${dot}${esc(id.location)}</div>
    <div class="contact">${id.links.map((l) => a(l.href, l.label)).join(dot)}</div>
    <div class="avail">${cv.availability.map(esc).join(`<span class="sep">|</span>`)}</div>
  </header>
  <main>
    <div class="stack"><b>${esc(cv.stackLabel)}</b> ${esc(cv.stack)}</div>
    ${section(cv.sections.profile, `<p class="profile">${esc(cv.profile)}</p>`)}
    ${section(cv.sections.skills, `<table>${cv.skills.map(([k, v]) => `<tr><td class="k">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table>`)}
    ${section(cv.sections.experience, cv.experience.map(entry).join(""))}
    ${section(cv.sections.projects, cv.projects.map(entry).join(""))}
    ${section(cv.sections.education, cv.education.map(entry).join(""))}
    ${section(cv.sections.languages, `<div class="langs">${cv.languages.map(([k, v]) => `<b>${esc(k)}</b> ${esc(v)}`).join(`<span class="sep">|</span>`)}</div>`)}
  </main></body></html>`;
}

await mkdir(outDir, { recursive: true });
if (withPng) await mkdir(previewDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const A4_HEIGHT_PX = (297 / 25.4) * 96;
let overflow = false;
for (const cv of [fr, en]) {
  await page.setContent(html(cv), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const height = await page.evaluate(() => document.body.scrollHeight);
  if (height > A4_HEIGHT_PX) {
    overflow = true;
    console.error(`⚠ ${cv.file} dépasse une page A4 (${Math.round(height)} px > ${Math.round(A4_HEIGHT_PX)} px)`);
  }
  const pdf = await page.pdf({ format: "A4", printBackground: true, pageRanges: "1" });
  await writeFile(path.join(outDir, cv.file), pdf);
  console.log(`CV généré : public/cv/${cv.file} (${(pdf.length / 1024).toFixed(0)} Ko, ${Math.round(height)}/${Math.round(A4_HEIGHT_PX)} px)`);
  if (withPng) {
    await page.setViewportSize({ width: 794, height: Math.ceil(A4_HEIGHT_PX) });
    const png = await page.screenshot({ fullPage: false });
    await writeFile(path.join(previewDir, cv.file.replace(/\.pdf$/, ".png")), png);
  }
}
await browser.close();
if (overflow) process.exit(1);
