// Lance les tests visuels dans l'image Docker officielle de Playwright (même rendu que la CI Linux).
// Usage : npm run test:visual            → compare aux références
//         npm run test:visual -- --update-snapshots   → régénère les références
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const version = JSON.parse(readFileSync(new URL("../node_modules/@playwright/test/package.json", import.meta.url))).version;
const image = `mcr.microsoft.com/playwright:v${version}-noble`;
const extra = process.argv.slice(2);

const result = spawnSync(
  "docker",
  [
    "run", "--rm", "--ipc=host",
    "-v", `${process.cwd()}:/work`, "-w", "/work",
    "-e", "CI=1",
    image,
    "node", "node_modules/@playwright/test/cli.js", "test", "-c", "playwright.visual.config.js", ...extra,
  ],
  { stdio: "inherit" },
);
process.exit(result.status ?? 1);
