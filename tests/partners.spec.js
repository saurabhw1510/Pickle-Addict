import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("seven partners move continuously and the motion can be paused", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/partners");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const carousel = page.getByRole("region", { name: "Brand partners" });
  const track = carousel.locator(".partner-marquee-track");
  await expect(
    carousel.locator(".partner-marquee-group").first().locator("li"),
  ).toHaveCount(7);
  await expect(
    carousel.locator('[aria-hidden="true"].partner-marquee-group'),
  ).toHaveCount(1);
  await expect(track).toHaveCSS("animation-name", "partner-drift");
  await expect(track).toHaveCSS("animation-timing-function", "linear");
  const initial = await track.evaluate(
    (node) => getComputedStyle(node).transform,
  );
  await expect
    .poll(() => track.evaluate((node) => getComputedStyle(node).transform))
    .not.toBe(initial);
  await carousel
    .getByRole("button", { name: "Pause partner carousel" })
    .click();
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await carousel.getByRole("button", { name: "Play partner carousel" }).click();
  await expect(track).toHaveCSS("animation-play-state", "running");
  await expect(
    carousel.getByRole("link", { name: /Visit ZyrexSports.com/ }),
  ).toHaveAttribute("href", "https://zyrexsports.com/");
});

test("partner logos are readable and accessible on mobile with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/partners");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const carousel = page.getByRole("region", { name: "Brand partners" });
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.locator(".partner-marquee-group")).toHaveCount(1);
  await expect(carousel.locator(".partner-marquee-track")).toHaveCSS(
    "animation-name",
    "none",
  );
  for (const logo of await carousel.getByRole("img").all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect(logo).toHaveJSProperty("complete", true);
    expect(await logo.evaluate((node) => node.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(carousel.getByRole("img", { name: "Fast&Up logo" })).toHaveCount(
    1,
  );
  await expect(
    carousel.getByRole("img", { name: "Pickleball Thane logo" }),
  ).toHaveCount(1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await carousel.screenshot({
    path: "test-results/review-partners-mobile.png",
  });
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
});
