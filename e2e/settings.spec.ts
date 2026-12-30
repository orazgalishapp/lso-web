import { expect } from "@playwright/test";
import { test } from "./test";
import { api, as, freshAccount, skipTour } from "./helpers";

test.beforeEach(({ page }) => skipTour(page));

test.describe("settings", () => {
  test.use({ storageState: as("student") });

  test("tabs: notifications switch saves, consents show locked ones, this device is listed", async ({ page, isMobile }) => {
    await page.goto("/ru/app/settings?tab=notifications");
    // Phone and desktop share one account and run at the same time, so only desktop flips the switch.
    if (!isMobile) {
    await expect(page.getByRole("switch", { name: /Напоминания об уроках/ })).toBeVisible();
    const sw = page.getByRole("switch", { name: /Напоминания об уроках/ });
    const was = await sw.isChecked();
    await sw.setChecked(!was, { force: true });
    await expect.poll(async () => (await (await api(page, "get", "/me/notification-settings")).json()).lessonReminders).toBe(!was);
    await sw.setChecked(was, { force: true });
    await expect.poll(async () => (await (await api(page, "get", "/me/notification-settings")).json()).lessonReminders).toBe(was);
    }

    await page.getByRole("tab", { name: "Мои согласия" }).click();
    await expect(page.getByText("Обязательное").first()).toBeVisible();

    await page.getByRole("tab", { name: "Устройства" }).click();
    await expect(page.getByText("Это устройство")).toBeVisible();
  });

  test("kk tabs", async ({ page }) => {
    await page.goto("/kk/app/settings");
    await expect(page.getByRole("tab", { name: "Менің келісімдерім" })).toBeVisible();
  });
});

test.describe("delete and restore", () => {
  test.skip(({ isMobile }) => isMobile, "one fresh account per run is enough");

  test("export data, delete with a fresh code, sign in again, restore", async ({ page }) => {
    test.setTimeout(120_000);
    const acc = await freshAccount(page, "student");
    await page.goto("/ru/app/settings?tab=privacy");

    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Скачать архив" }).click();
    expect((await download).suggestedFilename()).toMatch(/\.zip$/);

    const reauth = page.waitForResponse((r) => r.url().endsWith("/api/v1/me/reauth"));
    await page.getByRole("button", { name: "Удалить аккаунт" }).click();
    const { devCode } = (await (await reauth).json()) as { devCode: string };
    await page.getByLabel("Код из письма").fill(devCode);
    await page.getByRole("button", { name: "Удалить навсегда через 30 дней" }).click();
    await expect(page).toHaveURL(/\/ru$/);

    await page.goto("/ru/login");
    await page.getByLabel("Email").fill(acc.email);
    await page.getByLabel("Пароль").fill(acc.password);
    await page.getByRole("button", { name: "Войти" }).click();
    await expect(page).toHaveURL(/\/ru\/app\/restore$/);
    await expect(page.getByRole("heading", { name: "Аккаунт ждёт удаления" })).toBeVisible();
    await page.getByRole("button", { name: "Восстановить аккаунт" }).click();
    await expect(page).toHaveURL(/\/ru\/app$/);
  });
});
