// Tableau Markdown des scores Lighthouse mesurés (médiane des passages LHCI), pour le résumé du run CI.
import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(".lighthouseci/manifest.json", "utf8"));
const representative = manifest.filter((run) => run.isRepresentativeRun);
const pct = (v) => (typeof v === "number" ? Math.round(v * 100) : "—");

const lines = [
  "### Scores Lighthouse mesurés sur ce commit",
  "",
  "| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | TBT |",
  "|---|---|---|---|---|---|---|---|",
];

for (const run of representative) {
  const lhr = JSON.parse(readFileSync(run.jsonPath, "utf8"));
  const a = lhr.audits;
  const s = run.summary;
  lines.push(
    `| \`${new URL(run.url).pathname}\` | ${pct(s.performance)} | ${pct(s.accessibility)} | ${pct(s["best-practices"])} | ${pct(s.seo)} | ${a["largest-contentful-paint"].displayValue} | ${a["cumulative-layout-shift"].displayValue} | ${a["total-blocking-time"].displayValue} |`,
  );
}

lines.push("", `_Preset desktop, médiane de ${manifest.length / Math.max(representative.length, 1)} passages par page. Rapports HTML complets dans l'artefact « rapports-lighthouse »._`);
console.log(lines.join("\n"));
