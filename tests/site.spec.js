import { test, expect } from "@playwright/test";

// Advance only browser time; loader timing is verified separately in loader.spec.js.
test.beforeEach(async ({ page }) => {
  await page.clock.install();
  await page.route("https://www.google.com/maps?cid=**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<html><body>Map preview</body></html>",
    }),
  );
});
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/events",
  "/events/nights",
  "/events/atp",
  "/events/after-hours",
  "/events/dink-dynasty",
  "/events/photos",
  "/coaching",
  "/partners",
  "/about/vault",
  "/about",
  "/about/stories",
  "/contact",
];

for (const width of [360, 390, 768, 1440, 1920]) {
  test(`all routes fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const route of routes) {
      await page.goto(route);
      await page.clock.fastForward(3100);
      await page.locator(".page-loader").waitFor({ state: "detached" });
      await expect(page.locator("h1")).toBeVisible();
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      for (const photo of await page.locator("main img").all()) {
        await photo.scrollIntoViewIfNeeded();
        await expect(photo).toHaveJSProperty("complete", true);
        expect(
          await photo.evaluate((image) => image.naturalWidth),
        ).toBeGreaterThan(0);
      }
    }
    expect(errors).toEqual([]);
  });
}

test("desktop navigation, form validation, and WhatsApp enquiry", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.whatsappDrafts = [];
    window.open = (...args) => {
      window.whatsappDrafts.push(args);
      return null;
    };
  });
  await page.goto("/");
  await page.clock.fastForward(3100);
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await page
    .getByRole("navigation", { name: "Main navigation", exact: true })
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(page).toHaveURL("/about");
  await expect(page.locator("h1")).toContainText("MORE THAN");
  await page
    .locator("header")
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL("/contact");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.locator("#name")).toBeFocused();
  await expect(page.getByRole("status")).toHaveCount(0);
  await page.getByLabel("Your name").fill("Alex Test");
  await page.getByLabel("Email address").fill("invalid");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.locator("#email")).toBeFocused();
  expect(await page.evaluate(() => window.whatsappDrafts)).toEqual([]);
  await page.getByLabel("Email address").fill("alex@example.com");
  await page.getByLabel("Phone", { exact: false }).fill("+91 98765 43210");
  await page.getByLabel("What’s on your mind?").selectOption("My first game");
  await page
    .getByLabel("Your message")
    .fill("I would love to try a beginner session.");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Your WhatsApp draft is ready",
  );
  await expect(page.getByRole("status")).toBeFocused();
  const drafts = await page.evaluate(() => window.whatsappDrafts);
  expect(drafts).toHaveLength(1);
  expect(drafts[0].slice(1)).toEqual(["_blank", "noopener,noreferrer"]);
  const draft = new URL(drafts[0][0]);
  expect(draft.origin + draft.pathname).toBe("https://wa.me/917021982781");
  expect(draft.searchParams.get("text")).toBe(
    [
      "Hi Pickle Addict! ",
      "",
      "I'd like to enquire about *My first game*.",
      "",
      "*Name:* Alex Test",
      "*Email:* alex@example.com",
      "*Phone:* +91 98765 43210",
      "",
      "*Message:*",
      "I would love to try a beginner session.",
      "",
      "Please let me know the next steps. Thank you!",
      "",
      "_Enquiry from the Pickle Addict website_",
    ].join("\n"),
  );
  await expect(
    page.getByRole("link", { name: "Open WhatsApp again" }),
  ).toHaveAttribute("href", drafts[0][0]);
  await expect(page.getByLabel("Your name")).toHaveValue("Alex Test");
  await expect(
    page.getByRole("link", { name: "+91 70219 82781" }),
  ).toHaveAttribute("href", "tel:+917021982781");
});

test("mobile menu keyboard and navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.clock.fastForward(3100);
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL("/about");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toHaveCount(0);
});

test("reduced motion and accessibility", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of routes) {
    await page.goto(route);
    await page.clock.fastForward(3100);
    await page.locator(".page-loader").waitFor({ state: "detached" });
    for (
      let position = 0;
      position < (await page.evaluate(() => document.body.scrollHeight));
      position += 600
    ) {
      await page.evaluate((scroll) => window.scrollTo(0, scroll), position);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(
      (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
        .violations,
    ).toEqual([]);
    await page.screenshot({
      path: `test-results/${route === "/" ? "home" : route.slice(1)}-review.png`,
      fullPage: true,
    });
  }
  await page.goto("/");
  await page.clock.fastForward(3100);
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await expect(page.locator(".stat").first()).toContainText("500+");
  expect(
    await page
      .locator(".hero-photo img")
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await page.clock.fastForward(3100);
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
  });
  await page.screenshot({
    path: "test-results/home-mobile.png",
    fullPage: true,
  });
});

test("WhatsApp drafts preserve enquiry intent, special characters, and optional phone", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.whatsappDrafts = [];
    window.open = (url) => {
      window.whatsappDrafts.push(url);
      return null;
    };
  });
  await page.goto("/contact?interest=coaching");
  await page.clock.fastForward(3100);
  await page.locator(".page-loader").waitFor({ state: "detached" });
  await page.getByLabel("Your name").fill("  Aditi & Rohan  ");
  await page.getByLabel("Email address").fill("aditi+pickle@example.com");
  await page
    .getByLabel("Your message")
    .fill(
      "Weekend coaching? 50% beginner & 50% intermediate.\nCan we join together? 🏓",
    );
  await page.getByRole("button", { name: "Send Message" }).click();
  const drafts = await page.evaluate(() => window.whatsappDrafts);
  expect(drafts).toHaveLength(1);
  const message = new URL(drafts[0]).searchParams.get("text");
  expect(message).toContain("*Book a coaching session*");
  expect(message).toContain("*Name:* Aditi & Rohan");
  expect(message).toContain("aditi+pickle@example.com");
  expect(message).toContain(
    "50% beginner & 50% intermediate.\nCan we join together? 🏓",
  );
  expect(message).not.toContain("*Phone:*");
  await expect(page.getByLabel("Email address")).not.toHaveAttribute(
    "required",
    "",
  );
  await page.getByLabel("Email address").fill("");
  await page.getByRole("button", { name: "Send Message" }).click();
  const updatedDrafts = await page.evaluate(() => window.whatsappDrafts);
  expect(updatedDrafts).toHaveLength(2);
  const withoutEmail = new URL(updatedDrafts[1]).searchParams.get("text");
  expect(withoutEmail).toContain("*Name:* Aditi & Rohan");
  expect(withoutEmail).not.toContain("*Email:*");
  await expect(page.getByLabel("Your message")).toHaveValue(
    "Weekend coaching? 50% beginner & 50% intermediate.\nCan we join together? 🏓",
  );
});
