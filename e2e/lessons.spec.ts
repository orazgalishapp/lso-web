import { readFileSync } from "node:fs";
import { expect } from "@playwright/test";
import { test } from "./test";
import { as, skipTour } from "./helpers";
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

test.beforeEach(({ page }) => skipTour(page));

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

  test("a lesson the tutor suggested: accept books it, decline removes it", async ({ page }) => {
    const offer = (days: number) => {
      // 14:00 Kazakhstan time, on the booking grid and inside the tutor's hours below.
      const when = `date_trunc('day', now() + interval '${days} days') + interval '9 hours'`;
      sql(`insert into lesson_offers (tutor_id, student_id, starts_at, expires_at) values ('${userId(acc("tutor").email)}', '${userId(acc("student").email)}', ${when}, now() + interval '20 hours')`);
    };
    const tutor = userId(acc("tutor").email);
    sql(`insert into tutor_availability_rules (tutor_id, weekday, start_min, end_min) select '${tutor}', d, 0, 1440 from generate_series(1, 7) d where not exists (select 1 from tutor_availability_rules where tutor_id = '${tutor}')`);
    offer(6);
    offer(7);
    await page.goto("/ru/app/lessons");
    const offers = page.getByRole("region", { name: "Преподаватель предлагает урок" });
    await expect(offers.getByRole("article")).toHaveCount(2);
    await offers.getByRole("button", { name: "Принять" }).first().click();
    await expect(page.getByText("Урок записан")).toBeVisible();
    await expect(offers.getByRole("article")).toHaveCount(1);
    await expect(page.getByRole("button", { name: "Отменить" })).toHaveCount(1);
    await offers.getByRole("button", { name: "Отклонить" }).click();
    await expect(offers).toHaveCount(0);
    sql(`delete from bookings where tutor_id = '${tutor}' and room_name not like 'e2e-%'`);
  });

  test("billing shows the paid lessons with Асель", async ({ page }) => {
    await page.goto("/ru/app/billing");
    await expect(page.getByText("Уроки с ИИ-учителем Асель")).toBeVisible();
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

    await page.goto("/ru/app/lessons/profile");
    await expect(page.getByLabel("Ваша ссылка для учеников")).toHaveValue(/\/ru\/tutors\/[0-9a-f-]+\?invite=/);
    await expect(page.getByText("Согласен(на), что номер Kaspi увидят мои ученики")).toBeVisible();
  });
});
