import { expect } from "@playwright/test";
import { test } from "./test";
import { api, freshAccount, skipTour } from "./helpers";

const consent = { version: "2026-12-01", title: { ru: "Согласие", kk: "Келісім" }, url: { ru: "/ru/legal/telegram", kk: "/kk/legal/telegram" } };
const off = { available: true, botUsername: "uiLearn_bot", linked: false, blocked: false, notifications: true, linkedAt: null, consent };

/** The local API has no bot token, so the bot's answers are played here; the API tests cover the real ones. */
test("student: languages save; Telegram asks for consent, gives the link, shows connected, disconnects", async ({ page, isMobile }) => {
  await skipTour(page);
  await freshAccount(page, "student");
  await page.goto("/ru/app/settings");
  await page.getByRole("button", { name: "Қазақша" }).click();
  await page.getByRole("button", { name: "Казахский" }).click();
  await page.getByRole("button", { name: "Турецкий" }).click();
  await page.getByRole("button", { name: "Сохранить", exact: true }).first().click();
  await expect(page.getByText("✓ Сохранено")).toBeVisible();
  expect(await (await api(page, "get", "/me/languages")).json()).toEqual({ explainLang: "kk", spokenLanguages: ["kk", "tr"] });

  let status: object = off;
  await page.route("**/api/v1/me/telegram", async (r) => {
    if (r.request().method() === "DELETE") {
      status = off;
      return r.fulfill({ status: 204 });
    }
    return r.fulfill({ json: status });
  });
  await page.route("**/api/v1/me/telegram/link", (r) => {
    expect(r.request().postDataJSON()).toEqual({ consentVersion: consent.version });
    return r.fulfill({ json: { url: "https://t.me/uiLearn_bot?start=abc", expiresAt: "2030-01-01T00:00:00Z" } });
  });
  await page.goto("/ru/app/settings");
  // Desktop: its own section in the side menu; phone: a row on the settings page.
  await page.getByRole("link", { name: "Telegram", exact: true }).filter({ visible: true }).click();
  await expect(page).toHaveURL(/\/ru\/app\/telegram$/);
  const connect = page.getByRole("button", { name: "Подключить Telegram" });
  await expect(connect).toBeDisabled();
  await page.getByRole("checkbox", { name: /Я согласен/ }).check();
  await connect.click();
  await expect(page.getByRole("link", { name: "Открыть @uiLearn_bot" })).toHaveAttribute("href", /t\.me\/uiLearn_bot\?start=/);

  // A computer without the Telegram app: the same link in the browser, or the QR code for the phone.
  await expect(page.getByRole("link", { name: "Открыть в браузере" })).toHaveAttribute(
    "href",
    "https://web.telegram.org/a/#?tgaddr=tg%3A%2F%2Fresolve%3Fdomain%3DuiLearn_bot%26start%3Dabc",
  );
  if (!isMobile) await expect(page.getByRole("img", { name: "QR-код для подключения бота UiLearn" })).toBeVisible();

  status = { ...off, linked: true, linkedAt: "2026-12-22T10:00:00Z" }; // connected on the phone: the page notices by itself
  await expect(page.getByText("Подключён", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Отключить" }).click();
  await expect(connect).toBeVisible();
});

test("the consent document opens", async ({ page }) => {
  await page.goto("/ru/legal/telegram");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Согласие на передачу данных в Telegram-бот");
});
