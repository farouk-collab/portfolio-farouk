// Comportements indépendants du contenu : clavier, mobile, préférences utilisateur, interactions.
import { expect, test } from "./fixtures.js";

test.describe("navigation au clavier", () => {
  test("le premier Tab révèle le lien d'évitement, qui mène au contenu", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.locator('a[href="#contenu"]');
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#contenu$/);
  });

  test("la palette se pilote aux flèches et se ferme avec Échap", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    const options = page.getByRole("option");
    await expect(options.first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowDown");
    await expect(options.nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowUp");
    await expect(options.last()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("une recherche sans résultat l'indique clairement", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await page.getByRole("combobox").fill("zzzz-introuvable");
    await expect(page.getByRole("option")).toHaveCount(0);
    await expect(page.getByRole("dialog")).toContainText(/Aucun résultat/);
  });
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("le menu s'ouvre, se ferme avec Échap et après un choix", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Ouvrir le menu" });
    await toggle.click();
    const menu = page.locator("#menu-mobile");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Fermer le menu" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await toggle.click();
    await menu.getByRole("link", { name: "Contact" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
  });
});

test.describe("préférences utilisateur", () => {
  test("« réduire les animations » coupe le réseau animé et le bandeau défilant", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForTimeout(1500); // au-delà du démarrage différé du canvas
    const canvasOpacity = await page.locator("canvas").evaluate((c) => getComputedStyle(c).opacity);
    expect(canvasOpacity).toBe("0");
    const marquee = await page.locator(".marquee-track").first().evaluate((el) => getComputedStyle(el).animationName);
    expect(marquee).toBe("none");
  });

  test("sans préférence, le réseau animé apparaît", async ({ page }) => {
    await page.goto("/");
    await expect.poll(() => page.locator("canvas").evaluate((c) => getComputedStyle(c).opacity), { timeout: 5000 }).not.toBe("0");
  });
});

test.describe("interactions", () => {
  test("copier l'email remplit le presse-papiers et le confirme", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");
    await page.getByRole("button", { name: "Copier l'adresse" }).click();
    await expect(page.getByRole("button", { name: "Adresse copiée" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("farouksalami47@gmail.com");
  });

  test("la navigation signale la section visible", async ({ page }) => {
    await page.goto("/");
    await page.locator("#projets").scrollIntoViewIfNeeded();
    await page.locator("#projets h2").scrollIntoViewIfNeeded();
    await expect(page.locator('header nav a[href="#projets"]')).toHaveAttribute("aria-current", "location");
  });

  test("les blocs sous la ligne de flottaison apparaissent au défilement", async ({ page }) => {
    await page.goto("/");
    const block = page.locator("#contact-title").locator("xpath=..");
    await expect.poll(() => block.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
    await block.scrollIntoViewIfNeeded();
    await expect.poll(() => block.evaluate((el) => getComputedStyle(el).opacity), { timeout: 5000 }).toBe("1");
  });

  test("le contenu reste lisible sans JavaScript", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("#contact-title")).toBeVisible();
    await expect(page.locator("#projets article")).toHaveCount(8);
    await context.close();
  });
});
