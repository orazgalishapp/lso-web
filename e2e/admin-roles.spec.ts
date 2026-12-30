import { expect } from "@playwright/test";
import { test } from "./test";
import { createAccount } from "./accounts";
import { makeAdmin, sql, userId } from "./db";
import { freshAccount } from "./helpers";

test.skip(({ isMobile }) => isMobile, "opens a phone-size window itself");

test("admin → a person: roles are switches; a teacher shows what is missing before students see them", async ({ page, browser, baseURL }, info) => {
  test.setTimeout(90_000);
  const ctx = await browser.newContext({ baseURL });
  const { email } = await createAccount(ctx.request, "student");
  const id = userId(email);
  sql(`update users set birth_date = '1990-05-05' where id = '${id}'`);

  const admin = await freshAccount(page, "student", { name: "Админ" });
  makeAdmin(admin.email);
  await page.request.post("/api/v1/auth/logout", { headers: { "X-LSO-Client": "web" }, data: {} });
  expect((await page.request.post("/api/v1/auth/email/login", { headers: { "X-LSO-Client": "web" }, data: { email: admin.email, password: admin.password } })).ok()).toBeTruthy();

  await page.goto("/ru/admin");
  await page.getByRole("button", { name: "Люди", exact: true }).click();
  const open = async (who: string) => {
    await page.getByPlaceholder("Имя, email или телефон").fill(who);
    await page.getByRole("button", { name: "Найти" }).click();
    await page.getByRole("row").filter({ hasText: who }).getByRole("button").first().click();
  };
  await open(email);
  const sw = (name: string) => page.getByRole("switch", { name, exact: true });
  const roles = () => sql(`select string_agg(role, ',' order by role) from user_roles where user_id = '${id}'`);
  const confirm = page.getByRole("button", { name: "Подтвердить" });
  await expect(sw("Ученик")).toBeChecked();

  // Teacher: one tap, then the checklist.
  await sw("Преподаватель").click();
  await expect(sw("Преподаватель")).toBeChecked();
  await expect(page.getByText("Ученики пока не видят этого преподавателя")).toBeVisible();
  await page.screenshot({ path: info.outputPath("roles-1.png") });
  await page.getByRole("button", { name: "Одобрить" }).click();
  await page.getByRole("button", { name: "Дать месяц бесплатно" }).click();
  await confirm.click();
  await expect(page.getByText("Ученики видят этого преподавателя")).toBeVisible();
  await page.screenshot({ path: info.outputPath("roles-2.png") });

  // Admin and taking a role away are asked again; «Назад» changes nothing.
  await sw("Админ").click();
  await expect(page.getByText("Дать роль «Админ»?")).toBeVisible();
  await page.screenshot({ path: info.outputPath("roles-3.png") });
  await page.getByRole("button", { name: "Назад" }).click();
  expect(roles()).toBe("student,tutor");
  await sw("Преподаватель").click();
  await confirm.click();
  await expect(sw("Преподаватель")).not.toBeChecked();
  expect(roles()).toBe("student");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: info.outputPath("roles-phone.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.setViewportSize({ width: 1280, height: 800 });

  // Your own admin role cannot be switched off.
  await page.getByRole("button", { name: "Закрыть", exact: true }).click();
  await page.screenshot({ path: info.outputPath("list.png") });
  await open(admin.email);
  await expect(sw("Админ")).toBeDisabled();
  await ctx.close();
});
