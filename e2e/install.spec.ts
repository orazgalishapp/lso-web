import { expect } from "@playwright/test";
import { test } from "./test";
import { as, skipTour } from "./helpers";

test("the browser accepts the site as an app, in both languages", async ({ page }) => {
  for (const path of ["/ru", "/kk"]) {
    await page.goto(path);
    const cdp = await page.context().newCDPSession(page);
    const { installabilityErrors } = await cdp.send("Page.getInstallabilityErrors");
    // Playwright's own window is private, which Chrome never installs from.
    expect(installabilityErrors.map((e) => e.errorId).filter((id) => id !== "in-incognito")).toEqual([]);
    const { errors, data } = await cdp.send("Page.getAppManifest");
    expect(errors).toEqual([]);
    const m = JSON.parse(data!);
    expect(m).toMatchObject({ name: "UiLearn", start_url: "/app", display: "standalone" });
    for (const i of m.icons) expect((await page.request.get(i.src)).headers()["content-type"]).toBe("image/png");
  }
  // No sideways scrolling.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("the button opens the browser's install window once, then shows the steps", async ({ page }) => {
  await skipTour(page);
  await page.goto("/ru");
  const hero = page.getByRole("main").getByRole("button", { name: /Установить UiLearn/ });
  await expect(async () => {
    await page.evaluate(() => {
      const e = new Event("beforeinstallprompt", { cancelable: true });
      Object.assign(e, { prompt: async () => void (document.title = "PROMPT") });
      dispatchEvent(e);
    });
    await hero.click();
    await expect(page).toHaveTitle("PROMPT", { timeout: 1000 });
  }).toPass();
  await expect(page.getByRole("dialog")).toBeHidden();
  await hero.click();
  await expect(page.getByRole("dialog", { name: "UiLearn на вашем экране" })).toBeVisible();
  await page.getByRole("button", { name: "Понятно" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
});

const devices = {
  iphone: ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1", "На экран „Домой“"],
  instagram: ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 390.0", "Открыть в браузере"],
  android: ["Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36", "Добавить на главный экран"],
  windows: ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36", "адресной строке"],
  firefox: ["Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0", "Откройте uilearn.kz в Chrome"],
} as const;
for (const [name, [userAgent, words]] of Object.entries(devices)) {
  test.describe(name, () => {
    test.use({ userAgent });
    test("shows the steps for this device", async ({ page }) => {
      await skipTour(page);
      await page.goto("/ru");
      await expect(async () => {
        await page.getByRole("main").getByRole("button", { name: /Установить UiLearn/ }).click({ timeout: 1000 });
        await expect(page.getByRole("dialog")).toContainText(words, { timeout: 1000 });
      }).toPass();
    });
  });
}

test.describe("mac", () => {
  test.use({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15" });
  test("Safari on a Mac: Dock; a touch screen means iPad", async ({ page, isMobile }) => {
    await skipTour(page);
    // A real iPad reports 5 touch points; the emulated phone reports 1.
    if (isMobile) await page.addInitScript(() => Object.defineProperty(navigator, "maxTouchPoints", { get: () => 5 }));
    await page.goto("/ru");
    await expect(async () => {
      await page.getByRole("main").getByRole("button", { name: /Установить UiLearn/ }).click({ timeout: 1000 });
      await expect(page.getByRole("dialog")).toContainText(isMobile ? "На экран „Домой“" : "Добавить в Dock", { timeout: 1000 });
    }).toPass();
  });
});

for (const role of ["student", "tutor"] as const) {
  test.describe(`signed-in ${role}`, () => {
    test.use({ storageState: as(role) });
    test("laptop: side menu; phone: a card that stays closed, and settings", async ({ page, isMobile }) => {
      await skipTour(page);
      await page.goto(role === "tutor" ? "/ru/app/lessons" : "/ru/app");
      const button = page.getByRole("button", { name: /Установить UiLearn/ }).filter({ visible: true });
      await expect(button).toHaveCount(1);
      if (!isMobile) return;
      await page.getByRole("button", { name: "Скрыть", exact: true }).click();
      await expect(button).toHaveCount(0);
      await page.reload();
      await expect(page.getByRole("navigation").last()).toBeVisible();
      await expect(button).toHaveCount(0);
      await page.goto("/ru/app/settings");
      await expect(button).toHaveCount(1);
    });
  });
}
