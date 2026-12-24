import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";

const routes = [
  "/",
  "/offres",
  "/services",
  "/services/creation-site-vitrine",
  "/services/developpement-application-web",
  "/studio",
  "/realisations",
  "/contact",
  "/estimation",
  "/blog",
  "/mentions-legales",
  "/confidentialite",
];
for (const width of [320, 390, 768, 1024, 1440]) {
  test(`mise en page sans débordement à ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("main h1")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `Débordement de ${route} à ${width}px`).toBeLessThanOrEqual(1);
    }
    expect(errors).toEqual([]);
  });
}
test("menu mobile, fermeture clavier et navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Ouvrir le menu" });
  await toggle.click();
  await expect(page.getByRole("navigation", { name: "Navigation mobile" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .getByRole("navigation", { name: "Navigation mobile" })
    .getByRole("link", { name: "Offres & tarifs" })
    .click();
  await expect(page).toHaveURL(/\/offres$/);
  await expect(page.getByRole("navigation", { name: "Navigation mobile" })).toBeHidden();
});
test("le menu mobile disparaît quand l’écran s’élargit", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.getByRole("navigation", { name: "Navigation mobile" })).toBeHidden();
});
test("brief en un écran, validation et estimation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/estimation?format=express");
  const send = page.getByRole("button", { name: /Envoyer ma demande|Préparer mon e-mail/ });
  await send.click();
  await expect(page.getByText(/Choisissez le type de projet/)).toBeVisible();
  await page.getByRole("radio", { name: /Présenter mon activité/ }).check();
  await page
    .getByLabel(/Racontez votre projet/)
    .fill("Je souhaite présenter mon atelier et mes réalisations.");
  await page.getByLabel(/Budget prévu/).selectOption("2000-4000");
  await page.getByLabel(/Mise en ligne souhaitée/).selectOption("1-3-mois");
  await expect(page.locator(".estimate-result")).toContainText("1 990");
  await send.click();
  await expect(page.getByText(/Saisissez une adresse e-mail valide/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Continuer" })).toHaveCount(0);
  await expect(page.getByLabel(/Racontez votre projet/)).toHaveValue(
    "Je souhaite présenter mon atelier et mes réalisations.",
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(1);
});
test("FAQ accessible au clavier", async ({ page }) => {
  await page.goto("/");
  const summary = page.locator("summary").first();
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).not.toHaveAttribute("open", "");
});
test("captures de revue visuelle", async ({ page }, testInfo) => {
  const directory = `.cache/visual-review/${testInfo.project.name}`;
  await mkdir(directory, { recursive: true });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${directory}/home-${width}.png` });
    await page.locator(".offers-section").screenshot({ path: `${directory}/offers-${width}.png` });
    await page.locator(".brief-section").screenshot({ path: `${directory}/briefs-${width}.png` });
    await page.goto("/estimation");
    await expect(page.locator("main h1")).toBeVisible();
    await page.screenshot({ path: `${directory}/quote-${width}.png`, fullPage: true });
  }
});

test("accessibilité automatisée des pages et des formulaires", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of [
    "/",
    "/offres",
    "/contact",
    "/estimation",
    "/estimation?format=express",
    "/estimation?format=complet",
    "/realisations",
    "/services",
    "/services/creation-site-vitrine",
    "/services/developpement-application-web",
    "/studio",
    "/blog/prix-site-internet",
  ]) {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations, route).toEqual([]);
  }
});

test("les deux briefs sont accessibles directement depuis l’accueil", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [mode, title] of [
    ["express", "Votre projet, en quelques mots."],
    ["complet", "Commençons par votre activité."],
  ]) {
    await page.goto("/");
    await page.locator(".hero").getByRole("link", { name: "Parlons de votre projet" }).click();
    await expect(page).toHaveURL(/estimation\?format=express$/);
    await page.goto("/#votre-projet");
    await page
      .locator(".brief-section")
      .getByRole("link", { name: `Commencer le brief ${mode}` })
      .click();
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
  }
});

test("l’aide au choix conserve la page unique et l’autonomie dans le brief", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/offres");
  await page.locator(".offer-finder summary").click();
  await page.getByRole("radio", { name: "Présenter une offre sur une page", exact: true }).check();
  await page.getByRole("radio", { name: "Oui, je veux être autonome", exact: true }).check();
  await expect(page.locator(".finder-result")).toContainText("L’évolutif");
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze())
      .violations,
  ).toEqual([]);
  await page.getByRole("link", { name: "Préciser mon projet" }).click();
  await page.getByLabel(/^Votre activité/).fill("Menuiserie artisanale");
  await page.getByLabel(/Qui sont vos clients/).fill("Les particuliers du Loiret");
  await page.getByRole("checkbox", { name: "Recevoir des demandes" }).check();
  await page.getByRole("button", { name: "Continuer" }).click();
  await expect(page.locator('input[name="projectType"][value="landing"]')).toBeChecked();
  await page
    .getByLabel(/Racontez votre projet/)
    .fill("Une page pour présenter mon atelier et mes réalisations.");
  await page.getByRole("button", { name: "Continuer" }).click();
  await expect(page.getByLabel(/Combien de pages/)).toHaveValue("1");
  await expect(page.getByRole("checkbox", { name: "Modifier mes contenus" })).toBeChecked();
});
test("galerie, vue agrandie et défilement au clavier", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Projet suivant" }).click();
  await expect(page.locator(".rail h3").first()).toHaveText("Onze Rounds");
  await page.goto("/realisations#acro-g");
  await page.getByRole("button", { name: "Agrandir — Acro’G" }).click();
  const gallery = page.getByRole("dialog");
  await expect(gallery).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(gallery.getByRole("img")).toHaveAttribute("alt", /Galerie des interventions/);
  await page.keyboard.press("Escape");
  await expect(gallery).toBeHidden();
});
test("les coûts de première année suivent chaque prix de départ", async ({ page }) => {
  await page.goto("/offres");
  for (const [id, total] of [
    ["essentiel", "1 120"],
    ["vitrine", "2 120"],
    ["evolutif", "3 620"],
  ]) {
    const item = page.locator("#" + id);
    await item.locator("summary").click();
    await expect(item.locator(".year-cost strong")).toContainText(total);
  }
});

test("premier écran et navigation opaque qui se resserre sans décaler la page", async ({
  page,
}) => {
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const bar = page.locator(".site-header");
    await expect(bar).toHaveAttribute("data-compact", "false");
    await expect(bar).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(bar).toHaveCSS("box-shadow", "none");
    const initialWidth = await bar.evaluate((el) => el.getBoundingClientRect().width);
    expect(initialWidth).toBeLessThanOrEqual(1260);
    const initialHeight = await bar.evaluate((el) => el.getBoundingClientRect().height);
    const projects = page.locator("#realisations");
    const initialTop = await projects.evaluate((el) => el.getBoundingClientRect().top);
    expect(initialTop).toBeGreaterThanOrEqual(height - 1);
    await page.getByRole("link", { name: "Voir les projets" }).first().click();
    await expect(bar).toHaveAttribute("data-compact", "true");
    await expect
      .poll(() => bar.evaluate((el) => el.getBoundingClientRect().height))
      .toBeLessThan(initialHeight);
    await expect(bar).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(bar).toHaveCSS("border-top-left-radius", "50px");
    expect(await bar.evaluate((el) => el.getBoundingClientRect().width)).toBeCloseTo(
      initialWidth,
      0,
    );
    expect(await projects.evaluate((el) => el.getBoundingClientRect().top + scrollY)).toBeCloseTo(
      initialTop,
      0,
    );
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(bar).toHaveAttribute("data-compact", "false");
    await expect
      .poll(() => bar.evaluate((el) => el.getBoundingClientRect().height))
      .toBe(initialHeight);
    await expect(bar).toHaveCSS("box-shadow", "none");
  }
});
test("les cinq démonstrations ouvrent leurs captures mobile et bureau et leurs sites", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/realisations");
  await expect(page.locator(".portfolio h2")).toHaveText([
    "Pomora",
    "Onze Rounds",
    "Orvée",
    "Pli Sonore",
    "Travée",
    "Pilates Circle",
    "Midlife Engineering",
    "Acro’G",
    "Voyager",
  ]);
  for (const slug of ["pomora", "onze", "orvee", "pli", "travee"]) {
    const project = page.locator("#" + slug);
    const link = project.getByRole("link", { name: "Essayer la démo" });
    const url = "/demos/" + slug + "/index.html";
    await expect(link).toHaveAttribute("href", url);
    const response = await request.get(url);
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain("noindex,nofollow");
    await project.locator(".shot").click();
    const modal = page.getByRole("dialog");
    const image = modal.getByRole("img");
    await expect(image).toHaveAttribute("src", "/projects/" + slug + "-accueil-mobile.webp");
    await modal.getByRole("button", { name: "Capture suivante" }).click();
    const path = await image.getAttribute("src");
    expect(path).not.toContain("accueil");
    await modal.getByRole("button", { name: "Ordinateur" }).click();
    await expect(image).toHaveAttribute("src", path!.replace("-mobile", "-bureau"));
    await image.evaluate((el) => (el as HTMLImageElement).decode());
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
  }
});

test("accueil centré et décor fixe lorsque les animations sont réduites", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator('a[href^="/demos/"]')).toHaveCount(0);
  await expect(hero.locator("canvas")).toHaveCSS("opacity", "0");
  expect(await hero.evaluate((el) => getComputedStyle(el, "::before").backgroundImage)).toContain(
    "ribbons",
  );
  const title = hero.getByRole("heading", { level: 1 });
  await expect(title).toHaveCSS("text-align", "center");
  expect(
    await title.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return rect.left + rect.width / 2 - document.documentElement.clientWidth / 2;
    }),
  ).toBeCloseTo(0, 0);
});
test("les trois offres alignent leurs boutons sur tablette et ordinateur", async ({ page }) => {
  for (const path of ["/", "/offres"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 920 });
      const offsets = await page
        .locator(".rates .rate-main > .button")
        .evaluateAll((buttons) => buttons.map((b) => b.getBoundingClientRect().top));
      expect(offsets).toHaveLength(3);
      expect(Math.max(...offsets) - Math.min(...offsets)).toBeLessThan(1);
    }
  }
});

test("détail sur place et devis prérempli pour chaque offre", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [id, name, example, total] of [
    ["essentiel", "L’essentiel", "photographe", "1 120"],
    ["vitrine", "La vitrine", "menuisier", "2 120"],
    ["evolutif", "L’évolutif", "architectes", "3 620"],
  ]) {
    await page.goto("/");
    const card = page.locator("#" + id);
    const more = card.getByRole("button", { name: /Voir le détail de l’offre/ });
    const href = "/estimation?format=express&offre=" + id;
    await expect(card.getByRole("link", { name: /Demander un devis/ })).toHaveAttribute(
      "href",
      href,
    );
    await more.click();
    const modal = page.getByRole("dialog", { name });
    await expect(modal).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
    await expect(modal).toContainText(example);
    await expect(modal.locator("dl")).toContainText(total);
    await page.keyboard.press("Escape");
    await expect(more).toBeFocused();
    await more.click();
    await modal.getByRole("link", { name: "Demander un devis" }).click();
    await expect(page).toHaveURL(href);
    await expect(page.getByText("Offre choisie", { exact: false })).toContainText(name);
  }
});

test("les huit services illustrés mènent à leur budget et à leur propre formulaire", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/services");
  const directory = page.locator(".illustrated");
  await expect(directory.locator(".service-mark")).toHaveCount(8);
  const links = await directory
    .locator("a")
    .evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")!));
  for (const url of links) {
    await page.goto(url);
    await expect(page.locator(".service-cover .service-mark")).toBeVisible();
    await page.getByRole("link", { name: "Voir les tarifs" }).click();
    await expect(page.locator("#tarifs h2")).toBeInViewport();
    const href = await page.locator(".service-cover a").first().getAttribute("href");
    expect(href).toMatch(/^\/(estimation\?|contact)/);
    await expect(page.locator("#tarifs a")).toHaveAttribute("href", href!);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    ).toBeLessThanOrEqual(1);
  }
});
