import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function visit(page) {
  await page.goto("/partners");
  await page.locator(".page-loader").waitFor({ state: "detached" });
}

async function sliderIndex(slider) {
  return slider.locator(".swiper").evaluate((node) => node.swiper.realIndex);
}

async function sliderLabels(slider) {
  return slider.locator(".swiper-slide").evaluateAll((slides) =>
    slides
      .map((slide) => ({
        index: Number(slide.dataset.swiperSlideIndex),
        label: slide.querySelector(".partner-mark-label").textContent.trim(),
      }))
      .sort((a, b) => a.index - b.index)
      .map((slide) => slide.label),
  );
}

test("desktop partner marquee keeps all seven logos and pause control", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await visit(page);
  const carousel = page.getByRole("region", { name: "Brand partners" });
  const track = carousel.locator(".partner-marquee-track");
  await expect(
    carousel.locator(".partner-marquee-group").first().locator("li"),
  ).toHaveCount(7);
  await expect(
    carousel
      .locator(".partner-marquee-group")
      .first()
      .locator(".partner-mark-label"),
  ).toHaveText([
    "ZyrexSports.com",
    "Fast&Up",
    "LITA7",
    "Traction",
    "Pickleball Thane",
    "Playmakers Academy",
    "Total Sports & Fitness",
  ]);
  await expect(track).toHaveCSS("animation-name", "partner-drift");
  await expect(track).toHaveCSS("animation-duration", "10.5s");
  await expect(
    carousel.getByRole("link", {
      name: "Visit Pickleball Thane on Instagram (new tab)",
    }),
  ).toHaveAttribute("href", "https://www.instagram.com/pickleballthane/");
  await expect(
    carousel.getByRole("link", {
      name: "Visit Playmakers Academy on Instagram (new tab)",
    }),
  ).toHaveAttribute("href", "https://www.instagram.com/playmakerspickleball/");
  await carousel
    .getByRole("button", { name: "Pause partner carousel" })
    .click();
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await carousel.getByRole("button", { name: "Play partner carousel" }).click();
  await expect(track).toHaveCSS("animation-play-state", "running");
});

test("mobile shows two independent Swiper rows in the requested order", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await visit(page);
  const rows = page.locator(".partner-mobile-slider");
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0).locator(".swiper-slide")).toHaveCount(4);
  await expect(rows.nth(1).locator(".swiper-slide")).toHaveCount(3);
  expect(await sliderLabels(rows.nth(0))).toEqual([
    "ZyrexSports.com",
    "Fast&Up",
    "Traction",
    "LITA7",
  ]);
  expect(await sliderLabels(rows.nth(1))).toEqual([
    "Pickleball Thane",
    "Playmakers Academy",
    "Total Sports & Fitness",
  ]);
  for (const row of await rows.all()) {
    expect(
      await row
        .locator(".swiper")
        .evaluate((node) => node.swiper.params.slidesPerView),
    ).toBe(2);
    const fullyVisible = await row.locator(".swiper").evaluate((viewport) => {
      const bounds = viewport.getBoundingClientRect();
      return [...viewport.querySelectorAll(".swiper-slide")].filter((slide) => {
        const box = slide.getBoundingClientRect();
        return box.left >= bounds.left - 2 && box.right <= bounds.right + 2;
      }).length;
    });
    expect(fullyVisible).toBe(2);
  }
  await expect(
    page.locator(".partner-mobile-count, .partner-mobile-controls"),
  ).toHaveCount(0);
  await expect(page.locator(".partner-mobile-carousel button")).toHaveCount(0);
  for (const logo of await page.locator(".partner-mobile-carousel img").all()) {
    await expect(logo).toHaveJSProperty("complete", true);
    expect(await logo.evaluate((node) => node.naturalWidth)).toBeGreaterThan(0);
  }
  const firstIndex = await sliderIndex(rows.nth(0));
  const secondIndex = await sliderIndex(rows.nth(1));
  await rows.nth(0).focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => sliderIndex(rows.nth(0))).not.toBe(firstIndex);
  expect(await sliderIndex(rows.nth(1))).toBe(secondIndex);
  expect(
    await rows
      .nth(0)
      .locator(".swiper")
      .evaluate((node) => node.swiper.params.loop),
  ).toBe(true);
  await expect(page.locator(".bottom-cta")).toHaveCount(0);
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.locator(".partner-mobile-carousel").screenshot({
    path: "test-results/review-partners-mobile.png",
  });
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
});

test("both mobile Swiper rows auto advance and allow dragging", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  await page.goto("/partners");
  await page.clock.runFor(900);
  await page.locator(".page-loader").waitFor({ state: "detached" });
  const rows = page.locator(".partner-mobile-slider");
  const first = rows.nth(0);
  const second = rows.nth(1);
  for (const row of [first, second]) {
    expect(
      await row
        .locator(".swiper")
        .evaluate((node) => node.swiper.params.autoplay.delay),
    ).toBe(1500);
  }
  const firstIndex = await sliderIndex(first);
  const secondIndex = await sliderIndex(second);
  await page.clock.runFor(2900);
  await expect.poll(() => sliderIndex(first)).not.toBe(firstIndex);
  await page.clock.runFor(700);
  await expect.poll(() => sliderIndex(second)).not.toBe(secondIndex);
  const beforeDrag = await sliderIndex(first);
  const box = await first.locator(".swiper").boundingBox();
  await page.mouse.move(box.x + box.width * 0.8, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, box.y + 60, { steps: 10 });
  await page.mouse.up();
  await expect.poll(() => sliderIndex(first)).not.toBe(beforeDrag);
});
