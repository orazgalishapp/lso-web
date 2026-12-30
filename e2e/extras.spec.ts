import { expect } from "@playwright/test";
import { test } from "./test";
import { api, as, skipTour } from "./helpers";

// The welcome tour of a new account covers the page.
test.beforeEach(({ page }) => skipTour(page));

test.use({ storageState: as("student") });

test("review: «Учить» and «Найди пару» use my words", async ({ page }) => {
  for (const [en, tr] of [["apple", "яблоко"], ["river", "река"], ["window", "окно"], ["bread", "хлеб"]]) {
    await api(page, "post", "/me/words", { en, tr, source: "self" });
  }
  await page.goto("/ru/app/review");
  await page.getByRole("tab", { name: "Учить" }).click();
  await expect(page.getByText(/1 из \d+/)).toBeVisible();
  const options = page.locator("main button.min-h-12");
  await expect(options).toHaveCount(4);
  await options.first().click();
  await expect(page.getByRole("button", { name: "Дальше" })).toBeVisible();

  await page.getByRole("tab", { name: "Найди пару" }).click();
  await expect(page.getByText("Нажмите слово слева, потом его перевод справа.")).toBeVisible();
});

test("«Скоро»: bell opens the notifications page with a link to the email settings", async ({ page }) => {
  await page.goto("/ru/app");
  await page.getByRole("link", { name: "Уведомления" }).first().click();
  await expect(page).toHaveURL(/\/ru\/app\/notifications$/);
  await expect(page.getByText(/Пока мы присылаем их на email/)).toBeVisible();
  await page.getByRole("link", { name: "Настройки уведомлений" }).click();
  await expect(page).toHaveURL(/tab=notifications/);
});
