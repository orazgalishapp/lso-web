import { expect } from "@playwright/test";
import { test } from "./test";
import { readFileSync } from "node:fs";
import { as } from "./helpers";

const nav = (page: import("@playwright/test").Page, isMobile: boolean) => (isMobile ? page.locator("nav.fixed") : page.locator("aside nav"));

test.describe("signed out", () => {
  test("the cabinet sends you to login, and back after signing in", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "one real login per run (the API allows 20 per hour)");
    const { email, password } = JSON.parse(readFileSync("e2e/.auth/student.json", "utf8"));
    await page.goto("/ru/app/lessons");
    await expect(page).toHaveURL(/\/ru\/login$/);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Пароль").fill(password);
    await page.getByRole("button", { name: "Войти" }).click();
    await expect(page).toHaveURL(/\/ru\/app\/lessons$/);
  });

  test("robots.txt blocks indexing during the beta", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  });
});

test.describe("student", () => {
  test.use({ storageState: as("student") });

  test("menu has learning items; no demo banner", async ({ page, isMobile }) => {
    await page.goto("/ru/app");
    await expect(nav(page, isMobile).getByRole("link", { name: "Главная" })).toBeVisible();
    await expect(page.getByText("Демо: вход без аккаунта")).toHaveCount(0);
  });

  test("Kazakh cabinet uses the Kazakh menu", async ({ page, isMobile }) => {
    await page.goto("/kk/app");
    await expect(nav(page, isMobile).getByRole("link", { name: "Басты бет" })).toBeVisible();
  });
});

test.describe("tutor", () => {
  test.use({ storageState: as("tutor") });

  test("menu shows work items, not the course", async ({ page, isMobile }) => {
    await page.goto("/ru/app/lessons");
    await expect(nav(page, isMobile).getByRole("link", { name: "Расписание" })).toBeVisible();
    await expect(nav(page, isMobile).getByRole("link", { name: "Программа" })).toHaveCount(0);
  });
});
