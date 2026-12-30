import { expect } from "@playwright/test";
import { test } from "./test";
import { createAccount } from "./accounts";
import { makeAdmin, sql, userId } from "./db";
import { freshAccount } from "./helpers";

test.skip(({ isMobile }) => isMobile, "sets its own window sizes");

test("admin «Главная»: what waits, search, numbers; sections keep their place in the address", async ({ page, browser, baseURL }) => {
  test.setTimeout(90_000);
  const ctx = await browser.newContext({ baseURL });
  const applicant = (await createAccount(ctx.request, "tutor")).email;
  sql(`update tutor_profiles set status = 'applicant' where user_id = '${userId(applicant)}'`);
  const admin = await freshAccount(page, "student", { name: "Админ" });
  makeAdmin(admin.email);
  await page.request.post("/api/v1/auth/logout", { headers: { "X-LSO-Client": "web" }, data: {} });
  expect((await page.request.post("/api/v1/auth/email/login", { headers: { "X-LSO-Client": "web" }, data: { email: admin.email, password: admin.password } })).ok()).toBeTruthy();

  await page.goto("/ru/admin");
  await expect(page.getByRole("heading", { name: "Нужно ваше внимание" })).toBeVisible();
  await page.getByRole("button", { name: /Рассмотреть заявки преподавателей/ }).click();
  await expect(page).toHaveURL(/#tutors$/);
  await page.getByRole("button", { name: /^Заявки/ }).click();
  const row = page.getByRole("row").filter({ hasText: applicant });
  await expect(row).toContainText("не одобрен");
  await page.reload();
  await expect(page.getByRole("heading", { name: "Преподаватели", level: 1 })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Главная", level: 1 })).toBeVisible();

  // Search from the first screen; the whole row opens the person.
  await page.getByPlaceholder(/^Найти человека/).fill(applicant);
  await page.getByRole("button", { name: "Найти", exact: true }).click();
  await expect(page.getByRole("row")).toHaveCount(2);
  await page.getByRole("cell", { name: applicant }).click();
  await expect(page.getByRole("switch", { name: "Преподаватель", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Закрыть", exact: true }).click();

  // The list follows the typing.
  await page.getByPlaceholder("Имя, email или телефон").fill("нет такого человека");
  await expect(page.getByText(/^Никого не нашли/)).toBeVisible();

  // Phone and the Kazakh version: nothing sticks out sideways.
  await page.setViewportSize({ width: 390, height: 844 });
  for (const p of ["/ru/admin#overview", "/kk/admin#users", "/ru/admin#log", "/ru/admin#lessons"]) {
    await page.goto("about:blank");
    await page.goto(p);
    await expect(page.getByRole("heading", { level: 1 })).toBeAttached();
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), p).toBe(true);
    if (process.env.LOOK_OUT) await page.screenshot({ path: `${process.env.LOOK_OUT}/p-${p.replace(/\W+/g, "")}.png` });
  }
  await ctx.close();
});
