import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("partner logos browse with arrows and keyboard at desktop and mobile sizes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/partners");
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const carousel = page.getByRole("region", { name: "Brand partners" });
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.locator("li")).toHaveCount(5);
  await expect(carousel.locator(".partner-carousel-count")).toHaveText(
    "1-3 / 5 partners",
  );
  await carousel.getByRole("button", { name: "Next partners" }).click();
  await expect(carousel.locator(".partner-carousel-count")).toHaveText(
    "2-4 / 5 partners",
  );
  await carousel.getByRole("button", { name: "Previous partners" }).click();
  await expect(carousel.locator(".partner-carousel-count")).toHaveText(
    "1-3 / 5 partners",
  );
  await carousel.locator("ul").focus();
  await page.keyboard.press("ArrowLeft");
  await expect(carousel.locator(".partner-carousel-count")).toHaveText(
    "3-5 / 5 partners",
  );
  for (const image of await carousel.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty("complete", true);
    expect(
      await image.evaluate((element) => element.naturalWidth),
    ).toBeGreaterThan(0);
  }
  await carousel.getByRole("button", { name: "Next partners" }).click();
  await carousel.screenshot({
    path: "test-results/partners-desktop.png",
    animations: "disabled",
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(carousel.locator(".partner-carousel-count")).toHaveText(
    "1-1 / 5 partners",
  );
  await carousel.getByRole("button", { name: "Next partners" }).click();
  await expect(carousel.locator(".partner-carousel-count")).toHaveText(
    "2-2 / 5 partners",
  );
  await expect
    .poll(() =>
      carousel
        .locator("ul")
        .evaluate((track) =>
          Math.abs(
            track.children[1].getBoundingClientRect().left -
              track.getBoundingClientRect().left,
          ),
        ),
    )
    .toBeLessThan(2);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await carousel.screenshot({
    path: "test-results/partners-mobile.png",
    animations: "disabled",
  });
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
});

test("carousel autoplay can be paused", async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/partners");
  await page.clock.runFor(1600);
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const carousel = page.getByRole("region", { name: "Brand partners" });
  await carousel.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  const counter = carousel.locator(".partner-carousel-count");
  const initial = await counter.innerText();
  await page.clock.runFor(3600);
  await expect(counter).not.toHaveText(initial);
  await carousel
    .getByRole("button", { name: "Pause partner carousel" })
    .click();
  await page.clock.runFor(1000);
  await page.mouse.click(1, 1);
  const paused = await counter.innerText();
  await page.clock.runFor(8000);
  await expect(counter).toHaveText(paused);
  await expect(
    carousel.getByRole("button", { name: "Play partner carousel" }),
  ).toBeVisible();
});
