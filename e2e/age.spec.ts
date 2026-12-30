import { expect } from "@playwright/test";
import { test } from "./test";

const yearsAgo = (y: number, plusDays = 0) => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - y);
  d.setDate(d.getDate() + plusDays);
  return d.toISOString().slice(0, 10);
};

async function fill(page: import("@playwright/test").Page, birth: string) {
  await page.getByLabel("Имя").fill("Тест");
  await page.getByLabel("Email").fill("age-check@example.kz");
  await page.getByLabel("Пароль").fill("Uilearn-test-2026!");
  await page.getByLabel("Дата рождения").fill(birth);
  for (const box of await page.getByRole("checkbox").all()) {
    if (!(await box.isChecked())) await box.check();
  }
}

test("sign-up refuses under 16 with the new text", async ({ page }) => {
  await page.goto("/ru/signup");
  await expect(page.getByRole("main").getByText("Регистрация — с 16 лет.")).toBeVisible();
  await fill(page, yearsAgo(16, 3)); // turns 16 in a few days (margin for the Almaty date)
  await page.getByRole("button", { name: "Создать аккаунт" }).click();
  await expect(page.getByText("Регистрация доступна с 16 лет.")).toBeVisible();
  await expect(page).toHaveURL(/\/ru\/signup$/);
});

test("a teacher must be 18", async ({ page }) => {
  await page.goto("/ru/signup?role=tutor");
  await expect(page.getByText("Преподавателем можно стать с 18 лет.")).toBeVisible();
  await fill(page, yearsAgo(17));
  await page.getByRole("button", { name: "Создать аккаунт" }).click();
  await expect(page.getByRole("alert").getByText("Преподавателем можно стать с 18 лет.")).toBeVisible();
  await expect(page).toHaveURL(/role=tutor$/);
});

test("footer says 16+", async ({ page }) => {
  await page.goto("/ru");
  await expect(page.getByText("Только 16+")).toBeVisible();
});
