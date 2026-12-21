import { expect, test } from "@playwright/test";
import { api, as } from "./helpers";

test.use({ storageState: as("student") });

/** «How Was Your Summer?»: the lesson with written practice instead of retyping phrases. */
test("lesson in five steps: right and wrong answers, then the lesson is done and mistakes are saved", async ({ page }, info) => {
  const shot = (n: string) => (process.env.SHOTS ? page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-${n}.png` }) : null);
  const next = () => page.getByRole("button", { name: "Дальше", exact: true }).click();
  const pick = (name: string) => page.getByRole("button", { name, exact: true }).click();
  const check = () => pick("Проверить");
  const answer = async (text: string) => {
    await page.getByPlaceholder("Напишите по-английски…").fill(text);
    await check();
  };
  const build = async (...words: string[]) => {
    for (const w of words) await page.getByRole("button", { name: w, exact: true }).and(page.locator(":enabled")).last().click();
    await check();
  };

  await page.goto("/ru/app/lesson/IN-00-01");
  await expect(page.getByText("Поймите историю")).toBeVisible();
  await shot("1-intro");
  await pick("Начать");
  await pick("Перевод");
  await expect(page.getByText("Дана! Ты вернулась!")).toBeVisible();
  await shot("2-story");
  await page.getByRole("button", { name: "Прочитал(а)" }).click();

  // 1. Understand
  await pick("Dana");
  await expect(page.getByText("Дана как раз была на Алтае")).toBeVisible();
  await pick("Madina");
  await next();
  await pick("Плавала на байдарке вокруг озера");
  await next();
  await pick("Она ждала спокойное лето, а оно оказалось утомительным");
  await next();
  await shot("3-phrases");
  await page.getByRole("button", { name: "Понятно, к заданиям" }).click();

  // 2. Choose
  await pick("crowded");
  await expect(page.getByText("людей было меньше, чем вы ждали")).toBeVisible();
  await shot("4-choose");
  await pick("relaxing");
  await next();
  for (const w of ["get up", "highlight", "hired"]) {
    await pick(w);
    await next();
  }

  // 3. Build
  await build("you", "did", "do", "anything", "exciting", "over", "the summer");
  await expect(page.getByText("Вопрос начинается с did")).toBeVisible();
  await shot("5-build");
  await pick("Сбросить");
  await build("did", "you", "do", "anything", "exciting", "over", "the summer");
  await next();
  await build("we", "hired", "a kayak", "and", "went", "round", "the lake");
  await next();
  await build("it", "wasn't", "as", "hot", "as", "I'd", "expected");
  await next();

  // 4. Fix
  await answer("I didn't do nothing");
  await expect(page.getByText("Второе отрицание nothing лишнее")).toBeVisible();
  await answer("I didn’t do much");
  await shot("6-fix");
  await next();
  await answer("we rented a kayak");
  await next();
  await answer("The highlight was watching the sunrise");
  await next();

  // 5. Talk about yourself
  await answer("The highlight was swim in Kapchagay");
  await expect(page.locator("mark", { hasText: "swimming" })).toBeVisible();
  await shot("7-talk");
  await answer("The highlight was swimming in Kapchagay");
  await next();
  await answer("Yes, we went to Burabay with my cousins. We hired bikes.");
  await next();
  await answer("It was very hot there");
  await expect(page.getByText("А теперь сравните")).toBeVisible();
  await answer("It wasn't as hot as I'd expected");
  await next();

  await expect(page.getByText("Урок пройден!")).toBeVisible();
  await expect(page.getByText("Сохранено на странице «Прогресс».")).toBeVisible();
  await page.waitForLoadState("networkidle");
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-8-end.png` });
  const mine = await (await api(page, "get", "/me/mistakes")).json();
  expect(mine.recent.map((m: { right: string }) => m.right)).toContain("The highlight was swimming in Kapchagay");
  // The page is no wider than the screen.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
