import { expect } from "@playwright/test";
import { test } from "./test";
import { as, freshAccount, hideDevBadge, skipTour } from "./helpers";

const shot = (n: string, p: string) => (process.env.SHOTS ? `${process.env.SHOTS}/${n}-${p}.png` : null);

test("questionnaire: one question per screen, every answer is saved", async ({ page }, info) => {
  await freshAccount(page, "student", { onboarded: false });
  await skipTour(page);
  await hideDevBadge(page);
  const snap = async (n: string) => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const s = shot(n, info.project.name);
    if (s) await page.screenshot({ path: s, fullPage: true });
  };
  await page.goto("/ru/app/onboarding");
  await page.getByRole("button", { name: "Путешествия" }).click();
  await snap("ask1");
  await page.getByRole("button", { name: "Далее" }).click();
  await page.getByRole("button", { name: "Музыка" }).click();
  await page.getByRole("button", { name: "Своё" }).click();
  await page.getByRole("textbox").fill("K-pop");
  await snap("ask2");
  await page.getByRole("button", { name: "Далее" }).click();
  await snap("ask3");
  await page.getByRole("button", { name: "30 минут" }).click();
  await snap("ask4");
  await page.getByRole("button", { name: /Вечером/ }).click();
  await snap("ask5");
  await page.getByRole("button", { name: "Нет времени" }).click();
  const put = page.waitForRequest((r) => r.url().endsWith("/me/onboarding") && r.method() === "PUT");
  await page.getByRole("button", { name: "Готово" }).click();
  expect((await put).postDataJSON()).toEqual({
    goals: ["travel"],
    interests: ["music"],
    interestsOther: "K-pop",
    minutesPerDay: 30,
    reminderTime: "19:00",
    pastObstacles: ["no_time"],
    startFrom: "test",
  });
  await expect(page).toHaveURL(/\/ru\/app\/test$/);
});

test.describe("signed in", () => {
  test.use({ storageState: as("student") });

  for (const lang of ["ru", "kk"])
    test(`club: the dolphins from the videos (${lang})`, async ({ page }, info) => {
      await skipTour(page);
      await hideDevBadge(page);
      const pictures: number[] = [];
      page.on("response", (r) => r.url().includes("/club/") && r.url().endsWith(".webp") && pictures.push(r.status()));
      await page.goto(`/${lang}/app/club`);
      await expect(page.locator(".dolphin-strip")).toHaveCount(7);
      await expect.poll(() => pictures.filter((x) => x === 200 || x === 304).length).toBe(7);
      // While a partner speaks the strip runs through the mouth frames.
      const frames = await page.locator(".dolphin-strip").first().evaluate(async (el) => {
        el.classList.replace("dolphin-calm", "dolphin-talk");
        const seen = new Set<string>();
        for (let i = 0; i < 24; i++) {
          await new Promise((r) => setTimeout(r, 50));
          seen.add(getComputedStyle(el).backgroundPositionX);
        }
        el.classList.replace("dolphin-talk", "dolphin-calm");
        return [...seen].filter((x) => x !== "0px").sort(); // "0px" = before the first animation frame
      });
      expect(frames).toEqual(["0%", "50%", "75%"]);
      const s = shot(`club-${lang}`, info.project.name);
      if (s) await page.screenshot({ path: s, fullPage: true });
    });

  test("stories: the grammar the student typed, or an honest «not yet»", async ({ page }, info) => {
    await skipTour(page);
    await hideDevBadge(page);
    const make = async (topic: string) => {
      await page.getByRole("button", { name: /Создать историю|Новая история/ }).first().click();
      await page.getByRole("textbox").fill(topic);
      await page.getByRole("button", { name: "Дальше" }).click();
      await page.getByRole("radio", { name: /Выбирать|решать за героя|выбира/i }).first().click();
      await page.getByRole("radio", { name: /Реальная жизнь/ }).click();
      await page.getByRole("button", { name: "Дальше" }).click();
      await page.getByRole("radio", { name: "A2", exact: true }).click();
      await page.getByRole("button", { name: "Написать историю" }).click();
    };
    await page.goto("/ru/app/stories");
    await make("i want conditions");
    await expect(page.getByRole("heading", { name: "The Last Bus from Medeu" })).toBeVisible();
    await expect(page.getByText("First Conditional", { exact: true })).toBeVisible();
    const a = shot("story", info.project.name);
    if (a) await page.screenshot({ path: a });
    await page.goto("/ru/app/stories");
    await make("question tags");
    await expect(page.getByRole("heading", { name: "Истории на тему «question tags» пока нет" })).toBeVisible();
    const b = shot("story-none", info.project.name);
    if (b) await page.screenshot({ path: b, fullPage: true });
    await page.getByRole("button", { name: "Пассив" }).click();
    await expect(page.getByRole("heading", { name: "The Painting Was Stolen Twice" })).toBeVisible();
  });
});
