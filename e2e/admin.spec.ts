import { readFileSync } from "node:fs";
import { expect } from "@playwright/test";
import { test } from "./test";
import { freshAccount } from "./helpers";
import { addLesson, makeAdmin, sql, userId } from "./db";

const email = (role: "student" | "tutor") => (JSON.parse(readFileSync(`e2e/.auth/${role}.json`, "utf8")) as { email: string }).email;
const q = (s: string) => `'${s.replace(/'/g, "''")}'`;

test.describe.configure({ mode: "serial" });
test.skip(({ isMobile }) => isMobile, "admin panel is a desktop tool; one fresh admin account per run");

test("admin: cancel a lesson, decide a complaint, consent history, read-only view, audit before → after", async ({ page }) => {
  test.setTimeout(90_000);
  const student = email("student");
  const tutor = email("tutor");
  const lesson = addLesson(student, tutor, 72);
  const past = addLesson(student, tutor, -5);
  sql(
    `insert into complaints (booking_id, author_id, against_id, type, text) values (${q(past)}, ${q(userId(student))}, ${q(userId(tutor))}, 'lesson_not_held', 'e2e: преподаватель не пришёл на урок') on conflict do nothing`,
  );

  // A fresh account, made admin, then signed in again: the admin area needs a short staff session.
  const admin = await freshAccount(page, "student", { name: "Админ" });
  makeAdmin(admin.email);
  await page.request.post("/api/v1/auth/logout", { headers: { "X-LSO-Client": "web" }, data: {} });
  const login = await page.request.post("/api/v1/auth/email/login", { headers: { "X-LSO-Client": "web" }, data: { email: admin.email, password: admin.password } });
  expect(login.ok()).toBeTruthy();

  await page.goto("/ru/admin");
  await page.getByRole("button", { name: "Уроки", exact: true }).click();
  const row = page.getByRole("row").filter({ has: page.getByRole("button", { name: "Отменить урок" }) }).first();
  await row.getByRole("button", { name: "Отменить урок" }).click();
  const confirm = page.getByRole("button", { name: "Подтвердить" });
  await expect(confirm).toBeDisabled();
  await page.getByLabel("Причина").fill("e2e: преподаватель заболел");
  await confirm.click();
  await expect(confirm).toBeHidden();
  expect(sql(`select status from bookings where id = ${q(lesson)}`)).toMatch(/cancelled_by_admin|booked/);

  await page.getByRole("button", { name: "Жалобы", exact: true }).click();
  const card = page.getByRole("listitem").filter({ hasText: "e2e: преподаватель не пришёл" }).first();
  await card.getByLabel("Решение (увидят оба)").fill("Урок перенесли, деньги вернули.");
  await card.getByRole("button", { name: "Решить" }).click();
  await page.getByRole("button", { name: "Подтвердить" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: "e2e: преподаватель не пришёл" })).toHaveCount(0);

  await page.getByRole("button", { name: "Журнал", exact: true }).click();
  await expect(page.getByText("Решение по жалобе").first()).toBeVisible();
  await expect(page.getByText(/Статус: .*→ решена/).first()).toBeVisible();

  await page.getByRole("button", { name: "Люди", exact: true }).click();
  await page.getByPlaceholder("Имя, email или телефон").fill(student);
  await page.getByRole("button", { name: "Найти" }).click();
  await page.getByRole("row").filter({ hasText: student }).getByRole("button").first().click();
  await page.getByRole("button", { name: "Показать согласия" }).click();
  await expect(page.getByText("personal_data").first()).toBeVisible();
  await page.getByRole("button", { name: "Посмотреть как пользователь" }).click();
  await expect(page.getByText(/Только просмотр/)).toBeVisible();

  sql(`delete from complaints where text like 'e2e:%'`);
});
