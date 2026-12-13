import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { as } from "./helpers";
import { addLesson, approveTutor, sql, userId } from "./db";

const acc = (role: "student" | "tutor") => JSON.parse(readFileSync(`e2e/.auth/${role}.json`, "utf8")) as { email: string };

test.describe.configure({ mode: "serial" });
test.skip(({ isMobile }) => isMobile, "lessons change shared accounts: desktop only");

test.beforeAll(({}, info) => {
  if (info.project.name !== "desktop") return;
  const s = acc("student").email;
  const t = acc("tutor").email;
  approveTutor(t);
  // Old e2e lessons would crowd the lists: drop them first.
  sql(`delete from complaints where booking_id in (select id from bookings where room_name like 'e2e-%')`);
  sql(`delete from bookings where room_name like 'e2e-%'`);
  addLesson(s, t, 48);
  addLesson(s, t, -3);
  addLesson(s, t, -30, "missed");
});

test.describe("student", () => {
  test.use({ storageState: as("student") });

  test("cancel an upcoming lesson, see statuses, complain about a past one", async ({ page }) => {
    await page.goto("/ru/app/lessons");
    await page.getByRole("button", { name: "Отменить" }).first().click();
    await page.getByRole("button", { name: "Да, отменить" }).click();
    await expect(page.getByText("Урок отменён")).toBeVisible();
    await expect(page.getByText("Предстоящих уроков нет.")).toBeVisible();

    await page.getByRole("tab", { name: /Прошедшие/ }).click();
    await expect(page.getByText("Отменён учеником")).toBeVisible();
    await expect(page.getByText("Никто не пришёл")).toBeVisible();
    const done = page.locator("article", { hasText: "Состоялся" });
    await done.getByRole("button", { name: "Подробнее" }).click();
    await done.getByRole("button", { name: "Пожаловаться" }).click();
    await page.getByLabel("Поведение на уроке").check();
    await page.getByLabel("Опишите, что произошло").fill("Преподаватель опоздал на 20 минут.");
    await page.getByRole("button", { name: "Отправить жалобу" }).click();
    await expect(done.getByText("Ваша жалоба")).toBeVisible();
    await expect(done.getByRole("button", { name: "Пожаловаться" })).toHaveCount(0);
  });

  test("billing says the platform is free for students", async ({ page }) => {
    await page.goto("/ru/app/billing");
    await expect(page.getByText("Для учеников UiLearn бесплатен")).toBeVisible();
  });

  test("tutor invite link opens booking with that tutor", async ({ page }) => {
    const id = userId(acc("tutor").email);
    await page.goto(`/ru/tutors/${id}?invite=abcd1234`);
    await expect(page).toHaveURL(new RegExp(`/ru/app/tutors/book\\?id=${id}&invite=abcd1234$`));
  });
});

test.describe("tutor", () => {
  test.use({ storageState: as("tutor") });

  test("reply to the complaint, see students, subscription and invite link", async ({ page }) => {
    await page.goto("/ru/app/lessons");
    await page.getByRole("tab", { name: /Прошедшие/ }).click();
    const done = page.locator("article", { hasText: "Состоялся" });
    await done.getByRole("button", { name: "Подробнее" }).click();
    await expect(done.getByText("Жалоба на вас")).toBeVisible();
    await done.getByPlaceholder("Ваш ответ").fill("Извините, была пробка.");
    await done.getByRole("button", { name: "Ответить" }).click();
    await expect(done.getByText("Извините, была пробка.")).toBeVisible();

    await page.goto("/ru/app/students");
    await expect(page.getByText("Данияр")).toBeVisible();

    await page.goto("/ru/app/billing");
    await expect(page.getByText("14 673 ₸ в месяц")).toBeVisible();
    await expect(page.getByText("Активна")).toBeVisible();

    await page.goto("/ru/app/lessons/schedule");
    await expect(page.getByLabel("Ваша ссылка для учеников")).toHaveValue(/\/ru\/tutors\/[0-9a-f-]+\?invite=/);
    await expect(page.getByText("Согласен(на), что номер Kaspi увидят мои ученики")).toBeVisible();
  });
});
