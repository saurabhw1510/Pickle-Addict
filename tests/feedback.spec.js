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
  await expect(page.locator(".next-event-photo img")).toHaveAttribute(
    "src",
    "/images/events/pickleaddict-night-57-1280.webp",
  );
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

test("events is a gallery-only page and coaching has four programmes and two photos", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/events");
  await expect(page.locator("#upcoming, #past, #results")).toHaveCount(0);
  await expect(page.locator("main figure")).toHaveCount(4);
  await expect(
    page.getByRole("link", { name: "View Event Photos" }),
  ).toBeVisible();
  await visit(page, "/coaching");
  await expect(page.locator(".program-grid article")).toHaveCount(4);
  await expect(page.locator(".program-grid h3")).toHaveText([
    "Clinics",
    "Pickle Addict coaching (one-on-one sessions)",
    "Playmakers Academy (group sessions)",
    "Junior development",
  ]);
  const photos = page.getByRole("region", { name: "Coaching photos" });
  await expect(photos.getByRole("img")).toHaveAttribute(
    "src",
    "/images/tejas-1280.webp",
  );
  await photos
    .getByRole("button", { name: "Next Coaching photos slide" })
    .click();
  await expect(photos.getByRole("img")).toHaveAttribute(
    "src",
    "/images/coach-1200.webp",
  );
  await expect(photos.getByRole("img")).toHaveJSProperty("complete", true);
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
  await expect(page.locator(".contact-map")).toHaveAttribute(
    "title",
    "Proplay Sports Arena, Thane on Google Maps",
  );
  await expect(
    page.getByRole("link", { name: "Open Google Maps" }),
  ).toHaveAttribute("href", "https://maps.app.goo.gl/DgEfWAAdp2ZpbMg88");
  await expect(page.locator("footer").getByText(/Facebook/)).toHaveCount(0);
});

test("editorial photos have one placement and removed images never appear", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const seen = new Map();
  for (const route of [
    "/",
    "/events",
    "/events/nights",
    "/events/photos",
    "/about",
    "/about/vault",
    "/coaching",
  ]) {
    await visit(page, route);
    const images = await page
      .locator("main img")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("src")));
    if (route === "/coaching") {
      await page
        .getByRole("button", { name: "Next Coaching photos slide" })
        .click();
      images.push(
        await page.locator(".coaching-photo img").getAttribute("src"),
      );
    }
    for (const source of images) {
      expect(source).not.toMatch(/pickleaddict-night-(03|06)-/);
      const key = source.replace(/-(640|1200|1280|1920)\.webp$/, "");
      expect(
        seen.has(key),
        `${key} repeats on ${seen.get(key)} and ${route}`,
      ).toBe(false);
      seen.set(key, route);
    }
  }
  expect(seen.size).toBe(63);
});
