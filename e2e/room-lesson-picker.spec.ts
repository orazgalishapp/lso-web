import { chromium, expect } from "@playwright/test";
import { silent, test } from "./test";
import { createAccount } from "./accounts";
import { addLesson, approveTutor, sql, userId } from "./db";

test.skip(({ isMobile }) => isMobile, "opens its own two windows: once is enough");

test("tutor picks and changes the lesson inside the call; the student sees its slides", async ({ baseURL }, info) => {
  test.setTimeout(120_000);
  // Two people with a pretend camera and microphone, in the real video room.
  const browser = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] });
  try {
    const open = async (role: "student" | "tutor") => {
      const ctx = await browser.newContext({ baseURL, locale: "ru-RU", viewport: { width: 1280, height: 800 } });
      await silent(ctx);
      const { email } = await createAccount(ctx.request, role);
      if (role === "tutor") approveTutor(email);
      return { email, page: await ctx.newPage() };
    };
    const [t, s] = await Promise.all([open("tutor"), open("student")]);
    const [tutor, student] = [t.page, s.page];
    const tutorId = userId(t.email);
    const id = addLesson(s.email, t.email, 0);
    const stage = { say: ["Good morning!"], student: "Отвечает", keys: [] };
    const made = await tutor.request.post("/api/v1/lesson-plans", {
      headers: { "X-LSO-Client": "web" },
      data: {
        title: "E2E Coffee shop",
        level: "A1",
        content: {
          goal: "Заказать кофе",
          stages: Array.from({ length: 5 }, () => stage),
          slides: [{ title: "At the coffee shop", lines: ["Can I have a latte?"] }, { title: "Paying", lines: ["By card, please."] }],
          vocab: [{ en: "latte", tr: "латте" }],
          checklist: [],
          homework: [],
        },
      },
    });
    expect(made.ok(), await made.text()).toBeTruthy();

    await tutor.goto(`/ru/tutor/room/${id}`);
    await student.goto(`/ru/app/room/${id}`);
    await expect(tutor.getByText("К этому уроку план ещё не прикреплён.")).toBeVisible();

    // My own plan.
    await tutor.getByRole("button", { name: "Выбрать урок" }).click();
    const dialog = tutor.getByRole("dialog");
    await dialog.getByRole("button", { name: "Мои планы" }).click();
    await dialog.getByLabel("Найти урок").fill("coffee");
    await tutor.screenshot({ path: info.outputPath("picker-mine.png") });
    await dialog.getByRole("button", { name: /E2E Coffee shop/ }).click();
    await expect(dialog).toHaveCount(0);
    await expect(tutor.getByText("Good morning!")).toBeVisible();
    await expect(student.locator("header").getByText("E2E Coffee shop")).toBeVisible();
    await tutor.getByRole("button", { name: "▶" }).click();
    await expect(student.getByRole("heading", { name: "Paying" })).toBeVisible();

    // A ready course lesson instead, while a slide is on: it closes, the new lesson starts from slide 1.
    await tutor.getByRole("button", { name: "Сменить урок" }).click();
    await dialog.getByRole("button", { name: "Программа" }).click();
    await dialog.getByLabel("Найти урок").fill("EL-01-01");
    await tutor.screenshot({ path: info.outputPath("picker-course.png") });
    await dialog.locator("li button").first().click();
    await expect(dialog).toHaveCount(0);
    await expect(student.locator("header").getByText(/EL-01-01/)).toBeVisible();
    await expect(student.getByRole("heading", { name: "Paying" })).toHaveCount(0);
    await expect(tutor.getByText(/^1\/\d+$/)).toBeVisible();
    await tutor.getByRole("button", { name: "Показать слайд" }).click();
    await tutor.screenshot({ path: info.outputPath("room-after.png") });
    await student.screenshot({ path: info.outputPath("student-after.png") });

    // The same course lesson is not copied twice, and a refresh keeps the choice.
    await tutor.getByRole("button", { name: "Сменить урок" }).click();
    await dialog.getByLabel("Найти урок").fill("coffee");
    await dialog.getByRole("button", { name: /E2E Coffee shop/ }).click();
    await expect(dialog).toHaveCount(0);
    await tutor.getByRole("button", { name: "Сменить урок" }).click();
    await dialog.getByRole("button", { name: "Программа" }).click();
    await dialog.getByLabel("Найти урок").fill("EL-01-01");
    await dialog.locator("li button").first().click();
    await expect(dialog).toHaveCount(0);
    expect(sql(`select count(*) from lesson_plans where tutor_id = '${tutorId}' and course_lesson_id = 'EL-01-01'`)).toBe("1");
    await tutor.reload();
    await expect(tutor.getByRole("button", { name: "Сменить урок" })).toBeVisible();
    await expect(tutor.locator("header").getByText(/EL-01-01/)).toBeVisible();
    // Phone width: the picker fits.
    await tutor.setViewportSize({ width: 375, height: 812 });
    await tutor.getByRole("button", { name: "Сменить урок" }).click();
    await expect(dialog.getByRole("button", { name: "Программа" })).toBeVisible();
    await tutor.screenshot({ path: info.outputPath("picker-phone.png") });
    await tutor.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  } finally {
    await browser.close();
  }
});
