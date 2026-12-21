// Régression visuelle des zones clés, en desktop et en mobile, en français et en anglais.
// Animations désactivées et « réduire les animations » actif : captures déterministes.
import { expect, test } from "@playwright/test";

async function ready(page, path) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

for (const { path, name } of [
  { path: "/", name: "fr" },
  { path: "/en/", name: "en" },
]) {
  test(`hero ${name} (desktop)`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page, path);
    await expect(page).toHaveScreenshot(`hero-${name}-desktop.png`);
  });
}

test("hero fr (mobile)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page, "/");
  await expect(page).toHaveScreenshot("hero-fr-mobile.png");
});

for (const section of ["projets", "competences", "contact"]) {
  test(`section ${section} (desktop)`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page, "/");
    const el = page.locator(`#${section}`);
    await el.scrollIntoViewIfNeeded();
    // Les posters sont en chargement différé : on attend qu'ils soient décodés pour une capture stable.
    await el.evaluate((node) =>
      Promise.all([...node.querySelectorAll("img")].map((img) => { img.loading = "eager"; return img.decode().catch(() => {}); })),
    );
    await expect(el).toHaveScreenshot(`section-${section}.png`);
  });
}

test("palette de commandes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page, "/");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toHaveScreenshot("palette.png");
});

test("page 404", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page, "/n-existe-pas");
  await expect(page).toHaveScreenshot("page-404.png");
});
