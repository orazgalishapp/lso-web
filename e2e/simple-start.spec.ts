import { expect } from "@playwright/test";
import { test } from "./test";
import { api, as, freshAccount, hideDevBadge, skipTour } from "./helpers";

const shot = (n: string, p: string) => (process.env.SHOTS ? `${process.env.SHOTS}/${n}-${p}.png` : null);

test("programme: the level test first, no hand-picked level; «с нуля» builds the first course", async ({ page }, info) => {
  await freshAccount(page);
  await skipTour(page);
  await hideDevBadge(page);
  await page.goto("/ru/app/course");
  await expect(page.getByRole("main").getByRole("link", { name: /тест/i }).first()).toBeVisible();
  await expect(page.getByRole("radio")).toHaveCount(0);
  await expect(page.getByRole("main").locator('a[href*="/lesson/"]')).toHaveCount(0);
  const s = shot("programme-test", info.project.name);
  if (s) await page.screenshot({ path: s, fullPage: true });
  await page.getByRole("button", { name: /не знаю английский/ }).click();
  await expect(page.getByRole("main").locator('a[href*="/lesson/"]').first()).toBeVisible();
  const me = await (await api(page, "get", "/course/me")).json();
  expect(me.course.basis).toBe("beginner");
});

test.describe("signed-in pages", () => {
  test.use({ storageState: as("student") });

  test("games: one row of cards to swipe, the rest is folded; a card starts its game", async ({ page }, info) => {
    await skipTour(page);
    await hideDevBadge(page);
    await page.goto("/ru/app/games");
    const cards = page.getByRole("button", { name: /^Играть: / });
    await expect(cards).toHaveCount(14);
    await expect(page.locator("#ask")).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator("main ul").first().evaluate((u) => u.scrollTo({ left: 900 }));
    await expect(page.getByText("1 / 14")).toHaveCount(0);
    const s = shot("games", info.project.name);
    if (s) await page.screenshot({ path: s });
    await page.getByText("Игра по моей теме").click();
    await expect(page.locator("#ask")).toBeVisible();
  });

  test("prices: not free; no «Сообщения» in the menu", async ({ page }, info) => {
    await skipTour(page);
    await hideDevBadge(page);
    await page.goto("/ru/app/billing");
    await expect(page.getByText("Уроки с ИИ-учителем Асель")).toBeVisible();
    await expect(page.getByText(/3\s990/).first()).toBeVisible();
    await expect(page.getByText(/бесплат/i)).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Сообщения" })).toHaveCount(0);
    const s = shot("billing", info.project.name);
    if (s) await page.screenshot({ path: s, fullPage: true });
    await page.goto("/ru/app/messages");
    await expect(page.getByText(/404|не найден|нет такой/i).first()).toBeVisible();
  });
});
