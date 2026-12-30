import { expect } from "@playwright/test";
import { test } from "./test";

test("pricing: students free, tutors 14 673 ₸, comparison opens", async ({ page }) => {
  await page.goto("/ru/pricing");
  await expect(page.getByRole("heading", { name: "Ученикам", exact: true }).first()).toBeVisible();
  await expect(page.getByText("14 673 ₸").first()).toBeVisible();
  await page.getByRole("button", { name: "Сравнить тарифы" }).click();
  await expect(page.getByRole("columnheader", { name: "Преподаватель" })).toBeVisible();
  await page.goto("/kk/pricing");
  await expect(page.getByRole("heading", { name: "Оқытушыларға", exact: true }).first()).toBeVisible();
});

test("public pages: hreflang, Open Graph, open to search", async ({ page }) => {
  await page.goto("/kk/tutors");
  await expect(page.locator('link[rel="alternate"][hreflang="ru"]')).toHaveAttribute("href", /\/ru\/tutors$/);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "kk_KZ");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  await expect(page.getByText(/Бұл — карточка үлгілері/)).toBeVisible();
});

test("business request is sent to the API", async ({ page, isMobile }) => {
  test.skip(isMobile, "5 requests per hour per IP: desktop only");
  await page.goto("/ru/business#request");
  await page.getByLabel("Название компании").fill("ТОО E2E");
  await page.getByLabel("Ваше имя").fill("Тест");
  await page.getByLabel("Рабочий email").fill("hr-e2e@example.kz");
  await page.getByText("Согласен(на) на обработку персональных данных").click();
  const sent = page.waitForResponse((r) => r.url().includes("/api/v1/b2b-leads") && r.request().method() === "POST");
  await page.getByRole("button", { name: "Отправить заявку" }).click();
  expect((await sent).status()).toBe(201);
  await expect(page.getByText(/Заявка отправлена/)).toBeVisible();
});
