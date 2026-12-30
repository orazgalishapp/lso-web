import { expect } from "@playwright/test";
import { test } from "./test";
import { as, skipTour } from "./helpers";

const logo = "header a[aria-label='UiLearn']:visible, aside a[aria-label='UiLearn']:visible";

test.describe("signed in", () => {
  test.use({ storageState: as("student") });
  test.beforeEach(({ page }) => skipTour(page));

  test("the logo in the cabinet leads to the cabinet home", async ({ page }) => {
    await page.goto("/ru/app/settings");
    await page.locator(logo).first().click();
    await expect(page).toHaveURL(/\/ru\/app$/);
    await expect(page.locator(logo).first()).toBeVisible();
  });

  test("the landing page and the login form open the cabinet", async ({ page }) => {
    for (const path of ["/", "/ru", "/kk", "/ru/login"]) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/(ru|kk)\/app$/);
    }
  });

  test("public pages show «Мой кабинет» instead of «Войти», and their logo leads to the cabinet", async ({ page, isMobile }) => {
    await page.goto("/ru/pricing");
    if (isMobile) {
      await page.getByRole("button", { name: "Меню" }).click();
      await expect(page.getByRole("link", { name: "Мой кабинет" })).toBeVisible();
      await expect(page.getByRole("link", { name: "Войти" })).toHaveCount(0);
      await page.keyboard.press("Escape");
    } else {
      await expect(page.getByRole("banner").getByRole("link", { name: "Мой кабинет" })).toBeVisible();
      await expect(page.getByRole("banner").getByRole("link", { name: "Войти" })).toHaveCount(0);
    }
    await page.locator(logo).first().click();
    await expect(page).toHaveURL(/\/ru\/app$/);
  });
});

test("a guest still sees the landing page and the login form", async ({ page }) => {
  await page.goto("/ru");
  await expect(page).toHaveURL(/\/ru$/);
  await page.goto("/ru/login");
  await expect(page.locator("#password")).toBeVisible();
});

test("a dead session ends on the login form, without a redirect loop", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "lso_session", value: "dead", url: baseURL!, httpOnly: true }]);
  await page.goto("/ru");
  await expect(page).toHaveURL(/\/ru\/login$/);
  await expect(page.locator("#password")).toBeVisible();
  expect((await context.cookies()).some((c) => c.name === "lso_session")).toBe(false);
});
