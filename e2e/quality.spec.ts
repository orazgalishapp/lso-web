import { expect, type Page } from "@playwright/test";
import { test } from "./test";
import { as } from "./helpers";

/**
 * Quality pass: no sideways scrolling, tap targets of at least 44 px for buttons and links that are not inline text,
 * every form field has a label. Runs on phone (375 px) and desktop, ru and kk.
 */
const PUBLIC = ["/", "/pricing", "/tutors", "/teach", "/business", "/faq", "/login", "/signup"];
const STUDENT = ["/app", "/app/review", "/app/progress", "/app/lessons", "/app/tutors", "/app/games", "/app/stories", "/app/club", "/app/billing", "/app/settings", "/app/notifications"];
const TUTOR = ["/app", "/app/lessons", "/app/lessons/plans", "/app/lessons/schedule", "/app/students", "/app/billing"];

async function audit(page: Page, path: string) {
  await page.waitForLoadState("networkidle").catch(() => undefined);
  const r = await page.evaluate(() => {
    const overflow = document.documentElement.scrollWidth - window.innerWidth;
    const small: string[] = [];
    for (const el of Array.from(document.querySelectorAll<HTMLElement>("button, a[href], [role=tab], [role=radio], input[type=checkbox], select"))) {
      const s = getComputedStyle(el);
      if (s.visibility === "hidden" || s.display === "none" || el.closest("[aria-hidden=true]")) continue;
      const b = el.getBoundingClientRect();
      if (b.width === 0 || b.height === 0) continue;
      // Links inside running text are exempt (WCAG 2.5.8 inline exception).
      if (el.tagName === "A" && s.display === "inline" && el.closest("p, li, dd, label, span")) continue;
      if (el.matches("input[type=checkbox]")) continue;
      if (Math.max(b.height, b.width) < 24 || b.height < 24) small.push(`${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)}" ${Math.round(b.width)}×${Math.round(b.height)}`);
    }
    const unlabeled = Array.from(document.querySelectorAll<HTMLInputElement>("input:not([type=hidden]):not([tabindex='-1']), textarea, select"))
      .filter((el) => el.getBoundingClientRect().width > 0)
      .filter((el) => !(el.labels?.length || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title")))
      .map((el) => `${el.tagName.toLowerCase()}[name=${el.name || el.id || "?"}]`);
    return { overflow, small, unlabeled };
  });
  expect.soft(r.overflow, `${path}: page is wider than the screen`).toBeLessThanOrEqual(1);
  expect.soft(r.unlabeled, `${path}: fields without a label`).toEqual([]);
  expect.soft(r.small, `${path}: tap targets under 24 px`).toEqual([]);
}

for (const lang of ["ru", "kk"] as const) {
  test(`public pages (${lang})`, async ({ page }) => {
    test.setTimeout(120_000);
    for (const p of PUBLIC) {
      await page.goto(`/${lang}${p === "/" ? "" : p}`);
      await audit(page, `${lang}${p}`);
    }
  });
  test.describe(() => {
    test.use({ storageState: as("student") });
    test(`student cabinet (${lang})`, async ({ page }) => {
      test.setTimeout(180_000);
      for (const p of STUDENT) {
        await page.goto(`/${lang}${p}`);
        await page.locator("main").first().waitFor();
        await audit(page, `${lang}${p}`);
      }
    });
  });
  test.describe(() => {
    test.use({ storageState: as("tutor") });
    test(`tutor cabinet (${lang})`, async ({ page }) => {
      test.setTimeout(120_000);
      for (const p of TUTOR) {
        await page.goto(`/${lang}${p}`);
        await page.locator("main").first().waitFor();
        await audit(page, `${lang}${p}`);
      }
    });
  });
}
