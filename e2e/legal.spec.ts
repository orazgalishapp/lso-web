import { expect } from "@playwright/test";
import { test } from "./test";

test("offer: free for students, pay the tutor directly", async ({ page }) => {
  await page.goto("/ru/legal/offer");
  await expect(page.getByText("Платформа бесплатна для учеников")).toBeVisible();
  await expect(page.getByText("Отмена урока — не позже чем за 12 часов")).toBeVisible();
});

test("rules: no ban on contacts outside the platform", async ({ page }) => {
  await page.goto("/ru/legal/rules");
  await expect(page.getByText("Запрет контактов вне платформы")).toHaveCount(0);
  await expect(page.getByText("Преподаватель не уводит учеников, пришедших из каталога")).toBeVisible();
});

test("tutor agreement: subscription, no payouts or commission", async ({ page }) => {
  await page.goto("/kk/legal/tutor-agreement");
  await expect(page.getByText("Жазылым айына 14 673 ₸")).toBeVisible();
  await expect(page.getByText("Комиссия")).toHaveCount(0);
});
