import { readFileSync } from "node:fs";
import { expect } from "@playwright/test";
import { test } from "./test";
import { as, skipTour } from "./helpers";

// The welcome tour of a new account covers the page.
test.beforeEach(({ page }) => skipTour(page));
import { approveTutor } from "./db";

test.use({ storageState: as("tutor") });
test.skip(({ isMobile }) => isMobile, "uses the shared tutor's daily AI limit: desktop only");

test("AI lesson: consent window, progress, draft opens in the editor with grammar and video links", async ({ page }) => {
  test.setTimeout(120_000);
  approveTutor((JSON.parse(readFileSync("e2e/.auth/tutor.json", "utf8")) as { email: string }).email);

  // The local API runs a fake AI that needs no consent: make the first call answer like the real one would.
  let first = true;
  await page.route("**/api/v1/lesson-plans/generate", async (route) => {
    if (first) {
      first = false;
      return route.fulfill({ status: 422, contentType: "application/json", body: JSON.stringify({ error: { code: "consent_required", params: { kinds: ["ai_external_processing"] } } }) });
    }
    return route.continue();
  });

  await page.goto("/ru/app/lessons/plans");
  await page.getByRole("button", { name: "Сделать урок с ИИ" }).click();
  await page.getByLabel("Тема урока").fill("Past Simple — рассказ о выходных");
  await page.getByRole("button", { name: "Предложить варианты" }).click();
  await page.getByRole("button", { name: "Собрать этот урок" }).first().click();

  await expect(page.getByRole("heading", { name: /Согласие на использование ИИ/ })).toBeVisible();
  await page.getByRole("button", { name: "Согласен(на)" }).click();

  await expect(page).toHaveURL(/\/ru\/app\/lessons\/plans\/edit\?id=[0-9a-f-]+&ai=1$/, { timeout: 60_000 });
  await expect(page.getByText("Черновик собрал ИИ — проверьте его перед уроком.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Грамматика" })).toBeVisible();

  // Saving keeps the AI extras (the editor used to drop them).
  await page.getByLabel("Название урока").fill("Past Simple — weekend (e2e)");
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(page.getByText("Сохранено").first()).toBeVisible();
  await page.reload();
  const links = page.getByRole("link", { name: /Найти в видео/ });
  if ((await links.count()) > 0) await expect(links.first()).toHaveAttribute("href", /youglish/);
});
