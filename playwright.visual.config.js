import { defineConfig, devices } from "@playwright/test";

// Régression visuelle : captures comparées à des références générées sous Linux (CI ou Docker),
// pour un rendu des polices identique. En local : npm run test:visual (via Docker).
export default defineConfig({
  testDir: "tests/visual",
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.0005, animations: "disabled", caret: "hide" },
  },
  use: {
    baseURL: "http://localhost:4180",
    colorScheme: "dark",
    reducedMotion: "reduce",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "node scripts/serve-dist.mjs",
    url: "http://localhost:4180",
    reuseExistingServer: false,
  },
});
