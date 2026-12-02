import { test as base, expect } from "@playwright/test";

/**
 * Garde-fous appliqués automatiquement à chaque test e2e :
 * échec sur toute erreur console (hydratation, violation de CSP…) et sur toute requête vers un autre domaine.
 */
export const test = base.extend({
  guard: [
    async ({ page, baseURL }, use) => {
      const origin = new URL(baseURL).origin;
      const problems = [];
      page.on("console", (msg) => msg.type() === "error" && problems.push(`console : ${msg.text()}`));
      page.on("pageerror", (err) => problems.push(`exception : ${err.message}`));
      page.on("request", (req) => {
        const url = req.url();
        if (/^https?:/.test(url) && new URL(url).origin !== origin) problems.push(`requête tierce : ${url}`);
      });
      await use();
      expect(problems, problems.join("\n")).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
