import { test, expect } from "@playwright/test";

async function visit(page, route) {
  await page.goto(route);
  await page.locator(".page-loader").waitFor({ state: "detached" });
}

test("home headline, transparent brand mark, and photo 57 match the review", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "FIND YOUR GAME.",
  );
  await expect(page.locator(".after-hours-hero .eyebrow")).toContainText(
    "TOURNAMENT. TRAIN. CONNECT.",
  );
  await expect(page.locator(".next-event-photo img")).toHaveAttribute(
    "src",
    "/images/events/pickleaddict-night-57-1280.webp",
  );
  const homePhoto = await page.locator(".next-event-photo").boundingBox();
  const homeText = await page.locator(".next-event > div").boundingBox();
  expect(homeText.y).toBeGreaterThanOrEqual(homePhoto.y + homePhoto.height);
  const logo = page.locator("header .brand-logo");
  await expect(logo).toHaveAttribute("src", "/images/logo-mark.webp");
  const transparency = await logo.evaluate((image) => {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, 1, 1).data[3];
  });
  expect(transparency).toBe(0);
  await expect(
    page.locator("footer").getByRole("link", { name: "Instagram" }),
  ).toHaveAttribute("href", "https://www.instagram.com/pickleaddict_/");
});

test("events is a gallery-only page and coaching shows Tejas and the four requested programmes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/events");
  await expect(page.locator("#upcoming, #past, #results")).toHaveCount(0);
  await expect(page).toHaveURL("/events/nights");
  await expect(page.locator("main figure")).toHaveCount(6);
  await expect(page.locator(".page-hero .page-description")).toHaveCount(0);
  await expect(page.locator(".page-hero")).not.toContainText("AFTER HOURS");
  await visit(page, "/coaching");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "BUILD YOUR NEXT LEVEL WITH PICKLEADDICT.",
  );
  await expect(page.locator(".coaching-hero .text-line")).toHaveCount(2);
  await expect(page.locator(".program-grid article")).toHaveCount(4);
  await expect(page.locator(".program-grid h3")).toHaveText([
    "Playmakers Academy (Group Sessions)",
    "PickleAddict Coaching (1-on-1 Sessions)",
    "Junior Development",
    "Clinics",
  ]);
  await expect(page.locator(".program-grid .button span")).toHaveText([
    "Enquire Now",
    "Enquire Now",
    "Enquire Now",
    "Enquire Now",
  ]);
  const alignedActions = await page
    .locator(".program-grid article")
    .evaluateAll((cards) => {
      const links = cards.map((card) =>
        card.querySelector("a").getBoundingClientRect(),
      );
      return [
        Math.abs(links[0].bottom - links[1].bottom),
        Math.abs(links[2].bottom - links[3].bottom),
      ];
    });
  expect(alignedActions.every((difference) => difference <= 1)).toBe(true);
  await expect(page.locator(".coaching-photo .swiper-slide img")).toHaveCount(
    2,
  );
  await expect(
    page.locator(".coaching-photo .swiper-slide img").first(),
  ).toHaveAttribute("src", "/images/tejas-1280.webp");
  await expect(
    page.locator(".coaching-photo .swiper-slide img").nth(1),
  ).toHaveAttribute("src", "/images/events/pickleaddict-night-57-1280.webp");
  await expect(page.locator(".coaching-photo figcaption")).toHaveText(
    "Coach Tejas on court.",
  );
  await expect(page.locator(".coaching-photo figcaption")).toHaveCSS(
    "color",
    "rgb(255, 255, 255)",
  );
  await expect(
    page.getByText("PLAYER PROGRESSION", { exact: true }),
  ).toHaveCount(0);
  await expect(page.locator(".bottom-cta")).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  const columns = await page
    .locator(".program-grid")
    .evaluate(
      (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length,
    );
  expect(columns).toBe(2);
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const linesFit = await page
      .locator(".coaching-hero .text-line")
      .evaluateAll((lines) =>
        lines.every((line) => {
          const text = line.firstElementChild;
          const lineHeight = parseFloat(getComputedStyle(text).lineHeight);
          return text.getBoundingClientRect().height < lineHeight * 1.25;
        }),
      );
    expect(linesFit).toBe(true);
  }
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const linksFit = await page
      .locator(".program-grid article")
      .evaluateAll((cards) =>
        cards.every((card) => {
          const link = card.querySelector("a");
          const label = link.querySelector("span");
          const cardBox = card.getBoundingClientRect();
          const linkBox = link.getBoundingClientRect();
          const labelBox = label.getBoundingClientRect();
          const lineHeight = parseFloat(getComputedStyle(label).lineHeight);
          return (
            linkBox.right <= cardBox.right - 4 &&
            labelBox.height < lineHeight * 1.25
          );
        }),
      );
    expect(linksFit).toBe(true);
    const actionBottoms = await page
      .locator(".program-grid article a")
      .evaluateAll((links) =>
        links.map((link) => link.getBoundingClientRect().bottom),
      );
    expect(Math.abs(actionBottoms[0] - actionBottoms[1])).toBeLessThanOrEqual(
      1,
    );
    expect(Math.abs(actionBottoms[2] - actionBottoms[3])).toBeLessThanOrEqual(
      1,
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const intro = await page.locator(".coaching-intro").boundingBox();
  const heading = await page
    .locator(".coaching-programs .section-heading")
    .boundingBox();
  expect(heading.y - (intro.y + intro.height)).toBeLessThanOrEqual(45);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.locator(".program-grid").screenshot({
    path: "test-results/coaching-program-grid-mobile.png",
  });
});

test("floating Instagram link appears across the site", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    "/",
    "/coaching",
    "/events/photos",
    "/partners",
    "/contact",
  ]) {
    await visit(page, route);
    await expect(
      page.getByRole("link", {
        name: "Visit Pickle Addict on Instagram (new tab)",
      }),
    ).toHaveAttribute("href", "https://www.instagram.com/pickleaddict_/");
    await expect(page.locator(".floating-instagram svg")).toHaveCount(1);
    await expect(page.locator(".floating-instagram span")).toHaveCount(0);
  }
});

test("event pages have no hero description and mobile galleries show two images per row", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of [
    "/events/nights",
    "/events/atp",
    "/events/after-hours",
    "/events/dink-dynasty",
  ]) {
    await visit(page, route);
    await expect(page.locator(".page-hero .page-description")).toHaveCount(0);
    const gallery = page.locator(".event-collection-grid");
    if (await gallery.count()) {
      const columns = await gallery.evaluate(
        (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length,
      );
      expect(columns).toBe(2);
    }
  }
});

test("draft testimonials are labelled and contact uses the supplied map and Instagram", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/about/stories");
  await expect(page.getByText("Draft content for review.")).toBeVisible();
  const quotes = page.getByRole("region", { name: "Player testimonials" });
  const before = await quotes.locator("blockquote").innerText();
  await quotes
    .getByRole("button", { name: "Next Player testimonials slide" })
    .click();
  await expect(quotes.locator("blockquote")).not.toHaveText(before);
  await expect(
    quotes.getByText("SAMPLE TESTIMONIAL / AWAITING VALIDATION"),
  ).toBeVisible();
  await page.route("https://www.google.com/maps?cid=**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<html><body>Map preview</body></html>",
    }),
  );
  await visit(page, "/contact");
  await expect(page.getByText("TIME TO PLAY", { exact: true })).toHaveCount(0);
  await expect(page.getByText("DROP US A LINE", { exact: true })).toHaveCount(
    0,
  );
  await expect(page.locator(".bottom-cta")).toHaveCount(0);
  await expect(page.locator("footer a[href^='mailto:']")).toHaveCount(0);
  await expect(page.locator(".contact-map")).toHaveAttribute(
    "title",
    "Proplay Sports Arena, Thane on Google Maps",
  );
  await expect(
    page.getByRole("link", { name: "Open Google Maps" }),
  ).toHaveAttribute("href", "https://maps.app.goo.gl/DgEfWAAdp2ZpbMg88");
  await expect(
    page.locator(".contact-details").getByRole("link", {
      name: /6th Floor, Pickledeck, High Street Mall/,
    }),
  ).toHaveAttribute("href", "https://maps.app.goo.gl/pQ8hQYJ6nouikbLA8");
  await expect(page.locator("footer").getByText(/Facebook/)).toHaveCount(0);
});

test("About focuses on four founder stages and Tejas", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/about");
  await expect(page.locator(".about-banner img")).toHaveAttribute(
    "src",
    "/images/about-main-1280.webp",
  );
  await expect(
    page.getByRole("navigation", { name: "About navigation" }),
  ).toHaveCount(0);
  await expect(page.locator(".founder-journey li h3")).toHaveText([
    "Player",
    "Coach",
    "Community Builder",
    "Tournament Organizer",
  ]);
  await expect(page.getByText("Entrepreneur", { exact: true })).toHaveCount(0);
  const founderPhotos = page.locator(".founder-photo .swiper-slide img");
  await expect(founderPhotos).toHaveCount(3);
  for (const [index, src] of [
    "/images/tejas-1280.webp",
    "/images/home-banner-cutout-1280.webp",
    "/images/tejas-main-1280.webp",
  ].entries()) {
    await expect(founderPhotos.nth(index)).toHaveAttribute("src", src);
  }
  const founderPhoto = founderPhotos.first();
  await founderPhoto.scrollIntoViewIfNeeded();
  await expect(founderPhoto).toHaveJSProperty("complete", true);
  expect(
    await founderPhoto.evaluate((image) => image.naturalWidth),
  ).toBeGreaterThan(0);
  await expect(page.getByText("THE COMMUNITY BEHIND THE NAME")).toHaveCount(0);
  await expect(page.getByText("THE PEOPLE BEHIND THE GAME")).toHaveCount(0);
  await expect(page.locator(".bottom-cta")).toHaveCount(0);
  await page.locator(".founder-profile").screenshot({
    path: "test-results/about-founder-desktop.png",
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".founder-profile").screenshot({
    path: "test-results/about-founder-mobile.png",
  });
});

test("editorial photos have one placement and removed images never appear", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const seen = new Map();
  for (const route of [
    "/",
    "/events/nights",
    "/events/atp",
    "/events/after-hours",
    "/about",
    "/about/vault",
    "/coaching",
  ]) {
    await visit(page, route);
    const images = await page
      .locator("main img")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("src")));
    for (const source of images) {
      expect(source).not.toMatch(/pickleaddict-night-(03|06)-/);
      const key = source.replace(/-(640|1200|1280|1920)\.webp$/, "");
      if (seen.has(key)) {
        expect(
          [
            "/images/tejas",
            "/images/home-banner-cutout",
            "/images/events/pickleaddict-night-57",
          ],
          `${key} repeats on ${seen.get(key)} and ${route}`,
        ).toContain(key);
      }
      seen.set(key, route);
    }
  }
  expect(seen.size).toBe(48);
});
