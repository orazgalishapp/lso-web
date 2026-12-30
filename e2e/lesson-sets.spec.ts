import { expect } from "@playwright/test";
import { test } from "./test";
import { freshAccount, skipTour } from "./helpers";
import { makeAdmin, sql, userId } from "./db";

const H = { "X-LSO-Client": "web" };

/**
 * Sets of lessons with Асель: pick → pay by the Kaspi link → «Я оплатил(а)» → an admin confirms → lessons are open.
 * Needs the API with STUDENT_PLAN=on and KASPI_PAY_URL; elsewhere the sets are not offered and the test is skipped.
 */
test("student picks a set, says «Я оплатил(а)», an admin confirms, the lessons open", async ({ page, browser, baseURL, isMobile }) => {
  test.setTimeout(120_000);
  await skipTour(page);
  const student = await freshAccount(page, "student", { name: "Айгерим" });
  const plan = await (await page.request.get("/api/v1/me/plan")).json();
  test.skip(!plan.enabled, "the sets are switched off on this API");
  // The trial is over.
  sql(`update users set created_at = now() - interval '8 days' where id = '${userId(student.email)}'`);

  // The strip on the other pages can be closed, and stays closed.
  await page.goto("/ru/app");
  await expect(page.getByText("Уроки с Асель на паузе")).toBeVisible();
  await page.getByRole("button", { name: "Скрыть на неделю" }).click();
  await expect(page.getByText("Уроки с Асель на паузе")).toHaveCount(0);
  const loaded = page.waitForResponse((r) => r.url().endsWith("/me/plan") && r.ok());
  await page.reload();
  await loaded;
  await page.waitForTimeout(500); // time to draw it, if it were to come back
  await expect(page.getByText("Уроки с Асель на паузе")).toHaveCount(0);

  await page.goto("/ru/app/billing");
  await expect(page.getByText("Уроки с Асель на паузе").first()).toBeVisible();
  const sets = page.getByRole("radio");
  await expect(sets).toHaveCount(4);
  await expect(sets.nth(0)).toContainText("3 урока");
  await expect(sets.nth(3)).toContainText(/10\s690 ₸/);
  await sets.nth(1).click();
  await expect(sets.nth(1)).toBeChecked();

  const code = (await page.getByText(/^UL-\d{5}$/).textContent())!;
  await expect(page.getByRole("button", { name: "Копировать: Сумма" })).toBeVisible();
  const button = page.getByRole("link", { name: "Оплатить через Kaspi" });
  const qr = page.getByRole("img", { name: "Отсканируйте QR-код телефоном" });
  if (isMobile) {
    await expect(button).toHaveAttribute("href", plan.payUrl);
    await expect(qr).toBeHidden();
  } else {
    await expect(qr).toBeVisible();
    await expect(button).toBeHidden();
  }
  // Nothing sticks out sideways.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  // Another set keeps the code.
  await sets.nth(0).click();
  await expect(sets.nth(0)).toBeChecked();
  await expect(page.getByText(code, { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Я оплатил(а)" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Проверяем оплату" })).toContainText(code);
  await expect(sets).toHaveCount(0);

  const desk = await browser.newContext({ baseURL, viewport: { width: 1280, height: 800 }, locale: "ru-RU" });
  const office = await desk.newPage();
  const admin = await freshAccount(office, "student", { name: "Админ" });
  makeAdmin(admin.email);
  await office.request.post("/api/v1/auth/logout", { headers: H, data: {} });
  await office.request.post("/api/v1/auth/email/login", { headers: H, data: { email: admin.email, password: admin.password } });
  await office.goto("/ru/admin");
  await office.getByRole("button", { name: "Оплаты", exact: true }).click();
  const row = office.getByRole("listitem").filter({ hasText: code });
  await expect(row).toContainText(student.email);
  await row.getByRole("button", { name: "Подтвердить" }).click();
  await expect(office.getByRole("status")).toContainText("уроки открыты");
  await expect(row).toHaveCount(0);
  await desk.close();

  await page.reload();
  await expect(page.getByText("Осталось уроков: 3", { exact: true })).toBeVisible();
  await expect(page.getByText("Добавить уроки")).toBeVisible();
});
