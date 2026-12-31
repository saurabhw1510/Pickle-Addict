import { test, expect } from "@playwright/test";

test("four top-level sections with active parent and logo home link", async ({
  page,
}) => {
  await page.goto("/events/atp");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const navigation = page.getByRole("navigation", {
    name: "Main navigation",
    exact: true,
  });
  await expect(navigation.getByRole("link")).toHaveText([
    "Events",
    "Coaching",
    "Partners",
    "About",
  ]);
  await expect(
    navigation.getByRole("link", { name: "Events", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await page
    .locator("header")
    .getByRole("link", { name: "Pickle Addict home" })
    .click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "FIND YOUR GAME.",
  );
});

test("legacy links preserve filters and route to the right parent", async ({
  page,
}) => {
  for (const [oldPath, newPath] of [
    ["/atp", "/events/atp"],
    ["/stories", "/about/stories"],
    ["/vault?category=Community", "/about/vault?category=Community"],
  ]) {
    await page.goto(oldPath);
    await page.locator(".page-loader").waitFor({ state: "detached" });
    await expect(page).toHaveURL(newPath);
  }
  await expect(
    page.getByRole("button", { name: "Community", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("Events opens the Nights gallery and old photo links remain useful", async ({
  page,
}) => {
  await page.goto("/events");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await expect(page).toHaveURL("/events/nights");
  await expect(
    page
      .getByRole("navigation", { name: "Events navigation", exact: true })
      .getByRole("link", { name: "PickleAddict Nights", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.locator("main figure")).toHaveCount(6);
  await page.goto("/events/photos");
  await expect(page).toHaveURL("/events/nights");
  await page.goto("/about");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await expect(
    page.getByRole("navigation", { name: "About navigation" }),
  ).toHaveCount(0);
  await page.goto("/about/vault");
  await expect(page).toHaveURL("/about/vault");
});

test("Events shows exactly four collection tabs", async ({ page }) => {
  await page.goto("/events");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const tabs = page.getByRole("navigation", { name: "Events navigation" });
  await expect(tabs.getByRole("link")).toHaveText([
    "PickleAddict Nights",
    "ATP Events",
    "After Hours",
    "Dink Dynasty",
  ]);
  await tabs.getByRole("link", { name: "After Hours" }).click();
  await expect(page).toHaveURL("/events/after-hours");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AFTER");
  await tabs.getByRole("link", { name: "Dink Dynasty" }).click();
  await expect(page).toHaveURL("/events/dink-dynasty");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("DINK");
});

test("each Events gallery uses only its own uploaded folder", async ({
  page,
}) => {
  for (const [route, folder, count] of [
    ["/events/nights", "pickleaddict-nights", 6],
    ["/events/atp", "atp-events", 8],
    ["/events/after-hours", "after-hours", 4],
  ]) {
    await page.goto(route);
    await page.locator(".page-loader").waitFor({ state: "detached" });
    const photos = page.locator(".event-collection-grid img");
    await expect(photos).toHaveCount(count);
    expect(
      await photos.evaluateAll(
        (images, prefix) =>
          images.every((image) => image.getAttribute("src").startsWith(prefix)),
        `/images/collections/${folder}/`,
      ),
    ).toBe(true);
  }
  await page.goto("/events/nights");
  await expect(page.locator(".page-hero")).not.toContainText("AFTER HOURS");
  await page.goto("/events/dink-dynasty");
  await expect(page.locator(".event-collection-grid img")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Dink Dynasty photos are coming soon." }),
  ).toBeVisible();
});

for (const width of [360, 390]) {
  test(`mobile homepage stays compact at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.locator(".page-loader").waitFor({ state: "detached" });
    await page.evaluate(() => document.fonts.ready);
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    expect(height).toBeLessThan(1900);
    console.log(`Mobile homepage at ${width}px: ${height}px tall`);
    const primaryAction = page
      .locator(".hero-buttons")
      .getByRole("link", { name: "Explore Events" });
    const actionBox = await primaryAction.boundingBox();
    expect(actionBox.y + actionBox.height).toBeLessThan(844);
    await expect(
      page.getByText("PICKLE ADDICT / TOURNAMENT. TRAIN. CONNECT.", {
        exact: true,
      }),
    ).toBeVisible();
    const quickLinks = page.getByRole("navigation", {
      name: "Explore the site",
    });
    await expect(quickLinks.getByRole("link")).toHaveText([
      "Events",
      "Coaching",
      "Partners",
      "About",
      "Contact",
    ]);
    await expect(quickLinks).toBeVisible();
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(menu.getByRole("link")).toHaveCount(5);
    await menu.getByRole("link", { name: "Events", exact: false }).click();
    await expect(page).toHaveURL("/events/nights");
    await page
      .getByRole("navigation", { name: "Events navigation", exact: true })
      .getByRole("link", { name: "ATP Events", exact: true })
      .click();
    await expect(page).toHaveURL("/events/atp");
  });
}

test("supplied branding and event photos load, with portrait photos preserved", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/events/nights");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  for (const logo of await page.locator(".brand-logo").all()) {
    await expect(logo).toHaveJSProperty("complete", true);
    expect(await logo.evaluate((image) => image.naturalWidth)).toBeGreaterThan(
      0,
    );
  }
  await expect(page.locator("main figure")).toHaveCount(6);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator(".event-collection-grid")).toHaveCSS(
      "display",
      "grid",
    );
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveJSProperty("complete", true);
      expect(
        await image.evaluate((element) => element.naturalWidth),
      ).toBeGreaterThan(0);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `test-results/nights-${width}.png`,
      fullPage: true,
    });
  }
  await page.goto("/events/atp");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await expect(page.locator("main figure")).toHaveCount(8);
  await expect(page.locator("main figure img").first()).toHaveAttribute(
    "src",
    /\/images\/collections\/atp-events\//,
  );
  await page.goto("/about/vault?category=PickleAddict%20Nights");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const portrait = page.locator("img.portrait-photo").first();
  await portrait.scrollIntoViewIfNeeded();
  await expect(portrait).toHaveCSS("object-fit", "contain");
  await expect(portrait).toHaveJSProperty("complete", true);
  expect(
    await portrait.evaluate(
      (image) => image.naturalHeight > image.naturalWidth,
    ),
  ).toBe(true);
});

test("mobile home page links open the matching pages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await page
    .getByRole("navigation", { name: "Explore the site" })
    .getByRole("link", { name: "Partners" })
    .click();
  await expect(page).toHaveURL("/partners");
});

test("home banner, simplified layout, Tejas photo, and favicon render correctly", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await expect(page.locator(".hero-photo img")).toHaveAttribute(
    "src",
    "/images/home-banner-cutout-1280.webp",
  );
  await expect(
    page.getByRole("heading", { name: "Find your way in." }),
  ).toHaveCount(0);
  await expect(page.locator(".next-event-photo img")).toHaveAttribute(
    "src",
    "/images/events/pickleaddict-night-57-1280.webp",
  );
  const favicon = await page.request.get("/favicon-32x32.png");
  expect(favicon.ok()).toBe(true);
  expect(favicon.headers()["content-type"]).toContain("image/png");
  await expect(
    page.locator('link[rel="icon"][type="image/png"]'),
  ).toHaveAttribute("href", "/favicon-32x32.png");
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator("header")).toHaveCount(1);
    await expect(page.locator("main")).toHaveCount(1);
    await page.locator(".hero").screenshot({
      path: `test-results/updated-home-${width}.png`,
      animations: "disabled",
    });
  }
  await page.goto("/coaching");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const tejas = page.getByAltText(
    "Tejas on a pickleball court holding a paddle and an award",
  );
  await tejas.scrollIntoViewIfNeeded();
  await expect(tejas).toHaveJSProperty("complete", true);
  expect(await tejas.evaluate((image) => image.naturalWidth)).toBeGreaterThan(
    0,
  );
  await page.screenshot({
    path: "test-results/tejas-coaching.png",
    fullPage: true,
  });
});
