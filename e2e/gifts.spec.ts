import { expect } from "@playwright/test";
import { test } from "./test";
import { makeAdmin, sql } from "./db";
import { freshAccount } from "./helpers";

test.skip(({ isMobile }) => isMobile, "admin panel is a desktop tool; one fresh admin account per run");

test("admin: label a student, give a free lesson by the label, automatic birthday gift, pause", async ({ page, browser }) => {
  test.setTimeout(120_000);
  const label = `e2e-${Date.now()}`;
  const other = await browser.newContext();
  const student = await freshAccount(await other.newPage(), "student", { name: "Подарочный Ученик" });
  await other.close();
  const admin = await freshAccount(page, "student", { name: "Админ" });
  makeAdmin(admin.email);
  const headers = { "X-LSO-Client": "web" };
  await page.request.post("/api/v1/auth/logout", { headers, data: {} });
  expect((await page.request.post("/api/v1/auth/email/login", { headers, data: { email: admin.email, password: admin.password } })).ok()).toBeTruthy();

  await page.goto("/ru/admin");
  await page.getByRole("button", { name: "Люди", exact: true }).click();
  await page.getByPlaceholder("Имя, email или телефон").fill(student.email);
  await page.getByRole("button", { name: "Найти" }).click();
  await page.getByRole("row").filter({ hasText: student.email }).getByRole("button").first().click();
  await page.getByLabel("Новая метка").fill(label);
  await page.getByRole("button", { name: "Добавить", exact: true }).click();
  await expect(page.getByRole("button", { name: `Убрать: ${label}` })).toBeVisible();
  await page.getByRole("button", { name: "Закрыть" }).click();

  await page.getByRole("button", { name: "Бесплатные уроки", exact: true }).click();
  await expect(page.getByText("Выберите хотя бы одно условие.")).toBeVisible();
  const give = page.getByRole("button", { name: "Подарить", exact: true });
  await expect(give).toBeDisabled();
  await page.getByRole("group", { name: "Метки", exact: true }).getByRole("button", { name: label }).click();
  await expect(page.getByText("Подходит учеников: 1")).toBeVisible();
  await page.getByLabel("Уроков с Асель").fill("2");
  await page.getByRole("textbox", { name: "Название (видите только вы)" }).fill(label);
  await give.click();
  await expect(page.getByText("Учеников: 1. Каждому уроков: 2, на 14 дн.")).toBeVisible();
  await page.getByRole("button", { name: "Подтвердить" }).click();
  await expect(page.getByText("Готово. Подарено ученикам: 1.")).toBeVisible();
  expect(sql(`select plan_lessons_left from student_profiles p join users u on u.id = p.user_id where u.email = '${student.email}'`)).toBe("2");
  await expect(page.getByRole("listitem").filter({ hasText: label }).filter({ hasText: "завершён" })).toBeVisible();

  // Automatic, limited to this label so that nobody else in the local database gets it.
  await page.getByRole("button", { name: "День рождения", exact: true }).click();
  await page.getByRole("group", { name: "Метки", exact: true }).getByRole("button", { name: label }).click();
  await page.getByRole("textbox", { name: "Название (видите только вы)" }).fill(`${label}-др`);
  await expect(page.getByText(/Подходит учеников: \d/)).toBeVisible();
  await page.getByRole("button", { name: "Включить", exact: true }).click();
  await page.getByRole("button", { name: "Подтвердить" }).click();
  const card = page.getByRole("listitem").filter({ hasText: `${label}-др` });
  await card.getByRole("button", { name: "Пауза" }).click();
  await expect(card.getByText("на паузе")).toBeVisible();
  await card.getByRole("button", { name: "Завершить" }).click();
  await page.getByRole("button", { name: "Подтвердить" }).click();
  await expect(card.getByText("завершён")).toBeVisible();

  await page.getByRole("button", { name: "Выбрать людей" }).click();
  await page.getByLabel("Имя или email ученика").fill(student.email);
  await page.getByRole("button", { name: "Найти" }).click();
  await page.getByRole("button", { name: "+ Подарочный Ученик" }).click();
  await expect(page.getByText("Подходит учеников: 1")).toBeVisible();
  await page.screenshot({ path: test.info().outputPath("gifts.png"), fullPage: true });
  sql(`delete from gift_campaigns where name like 'e2e-%'`);
  sql(`delete from student_tags where tag like 'e2e-%'`);
});
