import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../src/projects";
for (const project of projects)
  test(
    "direct page and diagram: " + project.title,
    async ({ page, request }) => {
      const path = "/projects/" + project.slug;
      expect(await (await request.get(path)).text()).toContain(
        "<h1>" + project.title + "</h1>",
      );
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(path);
      await page.reload();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        project.title,
      );
      const nodes = page.locator(".diagram button");
      await nodes.nth(1).focus();
      await page.keyboard.press("Enter");
      await expect(page.locator("aside h3")).toHaveText(project.nodes[1][1]);
      await nodes.first().click();
      await expect(page.locator("aside h3")).toHaveText(project.nodes[0][1]);
      await page.getByText("Read diagram as text").click();
      await expect(page.locator(".diagram details")).toHaveAttribute(
        "open",
        "",
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(320);
      expect(errors).toEqual([]);
    },
  );
for (const path of [
  "/",
  "/projects/online-store-backend",
  "/how-this-site-ships",
])
  test("accessibility in both themes " + path, async ({ page }) => {
    await page.goto(path);
    for (const light of [false, true]) {
      if (light)
        await page.getByRole("button", { name: "Light theme" }).click();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    }
  });
test("mobile navigation, history, theme, reduced motion and widths", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await page.getByRole("button", { name: "Light theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("link", { name: "Explore my work" }).click();
  await page
    .getByRole("link", { name: "Inside the Online Store Backend" })
    .click();
  await expect(page.locator("h1")).toHaveText("Online Store Backend");
  await page.goBack();
  await expect(page).toHaveURL(/#projects$/);
  await page.goForward();
  await page.getByRole("link", { name: "Back to selected work" }).click();
  await expect(page.locator("#projects")).toBeFocused();
  await expect(page.locator("#projects")).toHaveCSS("outline-style", "none");
  await page.keyboard.press("Tab");
  const firstProject = page.locator("#projects a").first();
  await expect(firstProject).toBeFocused();
  await expect(firstProject).toHaveCSS("outline-style", "solid");
});
test("unknown routes", async ({ page }) => {
  for (const path of ["/missing", "/projects/unknown"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText("Page not found");
  }
});

test("professional project explorer updates the flow and opens the matching case study", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/");
  const explorer = page.getByRole("region", {
    name: "Explore professional work",
  });
  for (const [label, node, title] of [
    ["Database", "Sanitization", "Database maintenance automation"],
    ["Workflow", "Repository event", "Development workflow automation"],
    ["EdTech", "Frontend", "EdTech application engineering"],
  ]) {
    const choice = explorer.getByRole("button", { name: label, exact: true });
    await choice.focus();
    await page.keyboard.press("Enter");
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await expect(explorer.getByText(node, { exact: true })).toBeVisible();
    await expect(explorer.getByRole("link", { name: title })).toBeVisible();
  }
  await explorer.getByRole("link").click();
  await expect(page.locator("h1")).toHaveText("EdTech application engineering");
});

test("store examples follow the matching request path on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/online-store-backend");
  const selected = page.locator(".diagram button[aria-pressed=true]");
  const response = page.locator(".store-example pre");
  const example = JSON.parse(await response.innerText());
  expect(example).toMatchObject({
    ID: 1,
    name: "Notebook",
    stock: 8,
    DeletedAt: null,
  });
  await expect(page.getByRole("status")).toContainText("200 OK");
  const start = page.getByRole("button", { name: "Follow this request" });
  const next = page.getByRole("button", { name: "Next", exact: true });
  await start.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Previous" })).toBeDisabled();
  for (const label of [
    "Go / Gin API",
    "PostgreSQL",
    "Go / Gin API",
    "API client",
  ]) {
    await next.click();
    await expect(selected).toContainText(label);
  }
  await expect(next).toBeDisabled();
  await page.getByRole("button", { name: "Previous" }).click();
  await expect(selected).toContainText("Go / Gin API");
  await page.getByLabel("Product ID").selectOption("abc");
  await expect(start).toBeVisible();
  await expect(page.getByRole("status")).toContainText("400 Bad Request");
  expect(JSON.parse(await response.innerText())).toEqual({
    error: "invalid id format",
  });
  await start.click();
  await next.click();
  await next.click();
  await expect(next).toBeDisabled();
  await expect(page.locator(".request-guide")).toContainText("Step 3 of 3");
  await page.locator(".diagram button").last().click();
  await expect(start).toBeVisible();
  await expect(selected).toContainText("JWT authentication");
  await page.getByText("Read the request sequence").click();
  await expect(page.locator(".request-guide li")).toHaveCount(3);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test("footer opens the pre-rendered engineering note on mobile", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "How this site ships" })
    .click();
  await expect(page).toHaveURL(/\/how-this-site-ships$/);
  expect(await (await request.get(page.url())).text()).toContain(
    "<h1>How this site ships</h1>",
  );
  await expect(page).toHaveTitle(/How this site ships/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test.describe("phone navigation", () => {
  test.use({
    viewport: { width: 320, height: 568 },
    hasTouch: true,
    isMobile: true,
  });
  test("opens a case study by touch and keeps menu links keyboard reachable", async ({
    page,
  }) => {
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Open menu" });
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("navigation").getByRole("link", { name: "Work" }),
    ).toBeFocused();
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Work" })
      .tap();
    const study = page.getByRole("link", {
      name: "Inside the Online Store Backend",
    });
    await study.tap();
    await page.locator(".diagram button").nth(1).tap();
    await expect(page.locator("aside h3")).toHaveText("Go / Gin API");
    await page.getByRole("link", { name: "Back to selected work" }).tap();
    await expect(page.locator("#projects")).toBeFocused();
    await expect(page.locator("#projects")).toHaveCSS("outline-style", "none");
  });
});

test("motion follows the visitor preference on home and project pages", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const wire = page.locator(".lookup-path i").first();
  await expect(wire).toHaveCSS("animation-name", "request-connect");
  await page.getByRole("button", { name: "abc", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("400 Bad Request");
  await expect(page.getByRole("status")).toContainText(
    "before issuing a database query",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(wire).toHaveCSS("animation-name", "none");
  await page
    .getByRole("link", { name: "Read the handler and trace the request" })
    .click();
  await expect(page.locator("#handler")).toBeFocused();
  await page.goto("/projects/online-store-backend");
  await page.locator(".diagram button").nth(1).click();
  await expect(page.locator(".wire-active")).toHaveCount(3);
  await expect(page.locator(".wire-active").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".component-description")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".wire-active").first()).toHaveCSS(
    "animation-name",
    "trace-wire",
  );
});
