import { expect } from "@playwright/test";
import { test } from "./test";
import { api, as, freshAccount, skipTour } from "./helpers";

// The welcome tour of a new account covers the page.
test.beforeEach(({ page }) => skipTour(page));

test.describe("signed-in student", () => {
  test.use({ storageState: as("student") });

  test("word review: add a word, review it, find it in the dictionary", async ({ page }) => {
    await page.goto("/ru/app");
    const word = `e2e-${Date.now().toString(36)}`;
    const res = await api(page, "post", "/me/words", { en: word, tr: "проверка", source: "self" });
    expect(res.ok()).toBeTruthy();

    await page.goto("/ru/app/review");
    await expect(page.getByRole("heading", { name: "Повторение слов" })).toBeVisible();
    // Due cards come oldest first: go through them until ours is done (a fresh word is due now).
    const show = page.getByRole("button", { name: "Показать ответ" });
    for (let i = 0; i < 60; i++) {
      await expect(show.or(page.getByText("Готово!"))).toBeVisible();
      if (await page.getByText("Готово!").isVisible()) break;
      await show.click();
      await page.getByRole("button", { name: "Помню", exact: true }).click();
    }
    await expect(page.getByText("Готово!")).toBeVisible();

    await page.getByRole("tab", { name: "Мой словарь" }).click();
    await page.getByPlaceholder("Поиск слова").fill(word);
    await expect(page.getByText(word, { exact: true })).toBeVisible();
    page.once("dialog", (d) => d.accept());
    await page.getByRole("button", { name: `Удалить: ${word}` }).click();
    await expect(page.getByText("Ничего не нашлось.")).toBeVisible();
  });

  test("progress page shows real numbers and mistakes block", async ({ page }) => {
    await page.goto("/ru/app/progress");
    await expect(page.getByRole("heading", { name: "Прогресс" })).toBeVisible();
    await expect(page.getByText("Серия дней")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Мои типичные ошибки" })).toBeVisible();
  });

  test("home shows the review card and no sample mistakes", async ({ page }) => {
    await page.goto("/kk/app");
    await expect(page.getByRole("heading", { name: "Сөздерді қайталау" })).toBeVisible();
    await expect(page.getByText("What орнына Who")).toHaveCount(0);
  });

  test("activity is counted", async ({ page }) => {
    await page.goto("/ru/app");
    const before = await (await api(page, "get", "/me/progress")).json();
    const res = await api(page, "post", "/me/activity", { minutes: 1 });
    expect(res.ok()).toBeTruthy();
    const after = await res.json();
    expect(after.today.minutes).toBe(before.today.minutes + 1);
  });
});

test.describe("new student", () => {
  test.skip(({ isMobile }) => isMobile, "one fresh account per run is enough");

  test("onboarding → level test → result", async ({ page }) => {
    test.setTimeout(180_000);
    await freshAccount(page, "student", { onboarded: false });
    await page.goto("/ru/app");
    await expect(page).toHaveURL(/\/ru\/app\/onboarding$/);

    await page.getByRole("button", { name: "Работа и карьера" }).click();
    await page.getByRole("button", { name: "Далее" }).click();
    await page.getByRole("button", { name: "Музыка" }).click();
    await page.getByRole("button", { name: "Далее" }).click();
    await page.getByRole("button", { name: "20 минут" }).click(); // one answer: goes on by itself
    await expect(page).toHaveURL(/step=4/);
    await page.goBack();
    await expect(page.getByRole("button", { name: "20 минут" })).toHaveAttribute("aria-pressed", "true");
    await page.goForward();
    await page.getByRole("button", { name: "Вечером" }).click();
    await page.getByRole("button", { name: "Страх говорить" }).click();
    await page.getByRole("button", { name: "Готово" }).click();
    await expect(page).toHaveURL(/\/ru\/app\/test$/);

    await page.getByRole("button", { name: "Начать тест" }).click();
    const dontKnow = page.getByRole("button", { name: "Не знаю" });
    const result = page.getByText("Ваш уровень", { exact: true });
    for (let i = 0; i < 80; i++) {
      await expect(dontKnow.or(result)).toBeVisible();
      if (await result.isVisible()) break;
      await dontKnow.click({ timeout: 5_000 }).catch(() => undefined); // the last answer navigates away
    }
    await expect(page).toHaveURL(/\/ru\/app\/test\/result$/);
    await expect(result).toBeVisible();
    await expect(page.getByText("A1 — Beginner")).toBeVisible();
  });
});
