import { expect } from "@playwright/test";
import { test } from "./test";
import { api, freshAccount, hideDevBadge, skipTour } from "./helpers";

test("optional course: opens next to the level, a lesson brings you back, the level stays", async ({ page }, info) => {
  await freshAccount(page);
  await skipTour(page);
  await hideDevBadge(page);
  await api(page, "post", "/course/me/steps", { lessonIds: ["EL-00-01"] });

  await page.goto("/ru/app/course");
  await expect(page.getByText("Дополнительные курсы")).toBeVisible();
  const card = page.getByRole("button", { name: /English for Work/ });
  await expect(card).toContainText("0/12");
  await card.click();
  await expect(page).toHaveURL(/course=english-for-work/);
  const lesson = page.getByRole("link", { name: /Where I've Been, Where I'm Going/ }).first();
  await expect(lesson).toBeVisible();
  await expect(page.getByRole("link", { name: /That Was My Fault/ }).first()).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/course-${info.project.name}.png`, fullPage: true });

  // The lesson opens in steps, in English, and leads back to this course.
  await lesson.click();
  await expect(page).toHaveURL(/lesson\/EW-01-01/i);
  await expect(page.locator('a[href*="course=english-for-work"]').first()).toBeAttached();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/lesson-${info.project.name}.png` });

  // One lesson done: counted in the optional course, the student is still on Elementary.
  await api(page, "post", "/course/me/steps", { lessonIds: ["EW-01-01"] });
  await page.goto("/ru/app/course");
  await expect(page.getByRole("button", { name: /English for Work/ })).toContainText("1/12");
  await expect(page.getByRole("heading", { name: /Elementary/ })).toBeVisible();
  await expect(page.getByRole("radio")).toHaveCount(0); // the level is never picked by hand

  // «Back to the level» closes the optional course.
  await page.getByRole("button", { name: /English for Work/ }).click();
  await page.getByRole("button", { name: "Вернуться к уровню" }).click();
  await expect(page.getByRole("link", { name: /That Was My Fault/ })).toHaveCount(0);
});
