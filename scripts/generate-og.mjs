// Génère les images Open Graph (1200×630) servies lors du partage du lien
// (LinkedIn, etc.), une par langue, à partir du contenu localisé. Réutilise le
// Chromium de Playwright (déjà installé) : aucune dépendance supplémentaire, et
// l'image devient reproductible depuis le code au lieu d'être un binaire figé.
import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fontsDir = path.join(root, "node_modules");
const outDir = path.join(root, "public");

const { default: fr } = await import("../src/content/fr.js");
const { default: en } = await import("../src/content/en.js");
const { site } = await import("../src/content/shared.js");

// Palette : alignée sur src/styles/theme.css (aucune couleur en dur ailleurs).
const COLORS = { ink: "#05070c", accent: "#5eead4", eyebrow: "#5eead4", text: "#f8fafc", muted: "#64748b", pill: "#cbd5e1" };
// Stack mise en avant (indépendante de la langue, comme la marque).
const STACK = ["Python", "SQL", "Airflow", "dbt", "Kafka", "Docker", "Kubernetes"];
const domain = site.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

async function font(file) {
  const buf = await readFile(path.join(fontsDir, file));
  return buf.toString("base64");
}
const [display, mono] = await Promise.all([
  font("@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2"),
  font("@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2"),
]);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function html({ hero }) {
  const eyebrow = `${esc("Ayinde Farouk Salami")} — ${esc(hero.role)}`;
  const title = `${esc(hero.tagline[0])}<span class="accent">${esc(hero.tagline[1])}</span>`;
  const pills = STACK.map((s) => `<span class="pill">${esc(s)}</span>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face{font-family:Display;src:url(data:font/woff2;base64,${display}) format("woff2");font-weight:300 700}
    @font-face{font-family:Mono;src:url(data:font/woff2;base64,${mono}) format("woff2");font-weight:400 600}
    *{margin:0;padding:0;box-sizing:border-box}
    body{width:1200px;height:630px;overflow:hidden;background:${COLORS.ink};color:${COLORS.text};
      font-family:Display,sans-serif;position:relative;
      background-image:radial-gradient(900px 500px at 100% 0%,rgba(45,212,191,.16),transparent 60%),
        linear-gradient(rgba(148,163,184,.05) 1px,transparent 1px),
        linear-gradient(90deg,rgba(148,163,184,.05) 1px,transparent 1px);
      background-size:auto,48px 48px,48px 48px}
    .frame{position:absolute;inset:0;padding:72px 76px;display:flex;flex-direction:column}
    .top{display:flex;justify-content:space-between;align-items:center}
    .badge{width:74px;height:74px;border-radius:18px;border:1.5px solid rgba(94,234,212,.5);
      background:rgba(94,234,212,.07);display:flex;align-items:center;justify-content:center;
      font-family:Mono;font-weight:600;font-size:28px;color:${COLORS.accent};letter-spacing:1px}
    .domain{font-family:Mono;font-size:22px;color:${COLORS.muted}}
    .eyebrow{font-family:Mono;font-size:25px;color:${COLORS.eyebrow};margin-top:58px;letter-spacing:.5px}
    .title{font-weight:700;font-size:82px;line-height:1.08;letter-spacing:-1.5px;margin-top:18px;max-width:1020px}
    .accent{color:${COLORS.accent}}
    .pills{margin-top:auto;display:flex;gap:14px;flex-wrap:wrap}
    .pill{font-family:Mono;font-size:21px;color:${COLORS.pill};padding:11px 22px;border-radius:999px;
      border:1px solid rgba(148,163,184,.22);background:rgba(255,255,255,.03)}
  </style></head><body><div class="frame">
    <div class="top"><div class="badge">AF</div><div class="domain">${esc(domain)}</div></div>
    <div class="eyebrow">${eyebrow}</div>
    <div class="title">${title}</div>
    <div class="pills">${pills}</div>
  </div></body></html>`;
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [content, file] of [[fr, "og-image.png"], [en, "og-image-en.png"]]) {
  await page.setContent(html(content), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await writeFile(path.join(outDir, file), png);
  console.log(`OG généré : public/${file} (${content.locale}, ${(png.length / 1024).toFixed(0)} Ko)`);
}
await browser.close();
