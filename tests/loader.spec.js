import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function pauseClock(page) {
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
}

test("pickleball intro shows both players for the configured duration, then unlocks the page", async ({
  page,
}) => {
  await pauseClock(page);
  await page.goto("/");
  const loader = page.getByRole("status", { name: "Loading Pickle Addict" });
  await expect(loader).toBeVisible();
  await expect(loader.locator(".rally-player")).toHaveCount(2);
  await expect(loader.locator(".rally-ball")).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await expect(page.locator("main")).toHaveCount(1);
  expect(
    await page
      .locator("main")
      .evaluate((main) => Boolean(main.closest("[inert]"))),
  ).toBe(true);
  await page.screenshot({ path: "test-results/loader-desktop.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: "test-results/loader-mobile.png" });
  const duration = await loader.evaluate((node) =>
    parseFloat(node.style.getPropertyValue("--loader-duration")),
  );
  await page.clock.runFor(duration - 1);
  await expect(loader).toBeVisible();
  await page.clock.runFor(1);
  await page.clock.resume();
  await expect(loader).toHaveCount(0);
  await expect(page.locator("[inert]")).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await page
    .locator(".hero-buttons")
    .getByRole("link", { name: "Explore Events" })
    .click();
  await expect(page).toHaveURL("/events/nights");
  await expect(loader).toHaveCount(0);
});

test("intro respects reduced motion and is accessible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const loader = page.getByRole("status", { name: "Loading Pickle Addict" });
  await expect(loader).toBeVisible();
  await expect(loader.locator(".rally-ball")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(loader.locator(".rally-arm").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(result.violations).toEqual([]);
  await expect(loader).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("reveal test link counts down for three minutes before opening the site", async ({
  page,
}) => {
  await pauseClock(page);
  await page.goto("/?reveal=1");
  const countdown = page.getByRole("status", {
    name: "Pickle Addict site reveal countdown",
  });
  await expect(countdown).toBeVisible();
  await expect(countdown.getByRole("timer")).toHaveText("03:00");
  await expect(page.locator("main").locator("xpath=..")).toHaveAttribute(
    "inert",
    "",
  );
  await page.clock.runFor(60_000);
  await expect(countdown.getByRole("timer")).toHaveText("02:00");
  await page.clock.runFor(119_999);
  await expect(countdown).toBeVisible();
  await page.clock.runFor(1);
  await expect(countdown).toHaveCount(0);
  await expect(page.locator("[inert]")).toHaveCount(0);
});
