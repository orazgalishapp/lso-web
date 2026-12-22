import { expect, test } from "@playwright/test";
import { LESSON_PRACTICE } from "../src/content/practice/index";
import { api, as } from "./helpers";

test.use({ storageState: as("student"), actionTimeout: 6000 });

/** «How Was Your Summer?»: the lesson with written practice instead of retyping phrases. */
test("lesson in five steps: right and wrong answers, then the lesson is done and mistakes are saved", async ({ page }, info) => {
  const shot = (n: string) => (process.env.SHOTS ? page.waitForTimeout(900).then(() => page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-${n}.png` })) : null);
  // The widget the camera is on; finished widgets stay on the board.
  const now = page.locator(".lw.now");
  const next = () => now.getByRole("button", { name: "Next", exact: true }).click();
  const pick = (name: string) => now.getByRole("button", { name, exact: true }).click();
  const check = () => pick("Check");
  const answer = async (text: string) => {
    await now.getByPlaceholder("Write in English…").fill(text);
    await check();
  };
  const build = async (...words: string[]) => {
    for (const w of words) await now.getByRole("button", { name: w, exact: true }).and(page.locator(":enabled")).last().click();
    await check();
  };

  // From Intermediate up the lesson has no Russian or Kazakh, even on the Russian site.
  const english = async () => expect(await page.locator(".lw-board").innerText()).not.toMatch(/[а-яёәғқңөұүһі]/i);

  await page.goto("/ru/app/lesson/IN-00-01");
  await expect(now.getByText("Understand the story")).toBeVisible();
  await shot("1-intro");
  await english();
  await pick("Start");
  await expect(now.getByText("Did you do anything exciting over the summer?")).toBeVisible();
  await expect(now.getByRole("button", { name: "Перевод" })).toHaveCount(0);
  await shot("2-story");
  await page.getByRole("button", { name: "I've read it" }).click();

  // 1. Understand
  await pick("Show the story"); // looks back at the story widget
  await expect(page.getByText("Sounds amazing.")).toBeInViewport();
  await page.getByRole("button", { name: "Back to the task" }).click();
  // Dragging the board from an answer moves the board and does not choose the answer.
  await page.waitForTimeout(900);
  const box = (await now.getByRole("button", { name: "Madina", exact: true }).boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 90, box.y - 60, { steps: 6 });
  await page.mouse.up();
  await expect(now.getByRole("status")).toHaveCount(0);
  await page.getByRole("button", { name: "Back to the task" }).click();
  await pick("Dana");
  await expect(now.getByText("Dana was in the Altai")).toBeVisible();
  await pick("Madina");
  await next();
  await pick("She went round the lake in a kayak");
  await next();
  await pick("She expected a quiet summer, but it was tiring");
  await next();
  await shot("3-phrases");
  await page.getByRole("button", { name: "Got it, on to the tasks" }).click();

  // 2. Choose
  await pick("crowded");
  await expect(now.getByText("there were fewer people than you expected")).toBeVisible();
  await shot("4-choose");
  await pick("relaxing");
  await next();
  for (const w of ["get up", "highlight", "hired"]) {
    await pick(w);
    await next();
  }

  // 3. Build
  await build("you", "did", "do", "anything", "exciting", "over", "the summer");
  await expect(now.getByText("The question starts with did")).toBeVisible();
  await shot("5-build");
  await pick("Clear");
  await build("did", "you", "do", "anything", "exciting", "over", "the summer");
  await next();
  await build("we", "hired", "a kayak", "and", "went", "round", "the lake");
  await next();
  await build("it", "wasn't", "as", "hot", "as", "I'd", "expected");
  await next();

  // 4. Fix
  await answer("I didn't do nothing");
  await expect(now.getByText("You don't need a second negative word")).toBeVisible();
  await answer("I didn’t do much");
  await shot("6-fix");
  await next();
  await answer("we rented a kayak");
  await next();
  await answer("The highlight was watching the sunrise");
  await next();

  // 5. Talk about yourself
  await answer("The highlight was swim in Kapchagay");
  await expect(now.locator("mark", { hasText: "swimming" })).toBeVisible();
  await shot("7-talk");
  await answer("The highlight was swimming in Kapchagay");
  await next();
  await answer("Yes, we went to Burabay with my cousins. We hired bikes.");
  await next();
  await answer("It was very hot there");
  await expect(now.getByText("Now compare")).toBeVisible();
  await answer("It wasn't as hot as I'd expected");
  await next();

  await expect(now.getByText("Lesson complete!")).toBeVisible();
  await expect(now.getByText("Saved on your Progress page.")).toBeVisible();
  await page.waitForLoadState("networkidle");
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-8-end.png` });
  const mine = await (await api(page, "get", "/me/mistakes")).json();
  expect(mine.recent.map((m: { right: string }) => m.right)).toContain("The highlight was swimming in Kapchagay");
  expect(mine.recent.find((m: { right: string }) => m.right === "The highlight was swimming in Kapchagay").explain.ru).toMatch(/^After was/);
  await english();
  // Every widget is still on the board.
  await page.getByRole("button", { name: "Whole board" }).click();
  await expect(page.locator(".lw.done")).toHaveCount(19);
  await page.waitForTimeout(900);
  await shot("9-board");
  await page.getByRole("button", { name: "Back to the task" }).click();
  await expect(page.getByText("Lesson complete!")).toBeInViewport();
});

/** Lessons without written practice still open the older board: English from Intermediate up, the site's language below. */
for (const [lang, id, start, english] of [
  ["ru", "AD-01-01", "Start the lesson", true],
  ["kk", "AD-05-02", "Start the lesson", true],
  ["ru", "AD-04-02", "Start the lesson", true],
  ["ru", "PI-01-01", "Начать урок", false],
  ["kk", "EL-02-01", "Сабақты бастау", false],
] as const)
  test(`board of ${id} on the ${lang} site is ${english ? "in English only" : "in the student's language"}`, async ({ page }) => {
    await page.goto(`/${lang}/app/lesson/${id}`);
    const board = page.locator(".lb");
    await page.getByRole("button", { name: start }).click();
    const hint = board.locator(".lb-hint");
    const skip = board.locator(".lb-chip").last();
    await expect(async () => {
      if (await skip.isVisible()) await skip.click({ timeout: 500 }).catch(() => {});
      await expect(hint.first()).toBeVisible({ timeout: 300 });
    }).toPass({ timeout: 45_000 });
    // A wrong answer shows the correction.
    await board.locator(".lb-typer input").fill("banana");
    await board.locator(".lb-send").click();
    await expect(board.locator(".sticky.st-p")).toBeVisible();
    const text = await board.innerText();
    if (english) expect(text).not.toMatch(/[а-яёәғқңөұүһі]/i);
    else expect(text).toMatch(/[а-яё]/i);
  });

/** Every story opens, also those without speakers (posts, letters, essays), and the first task follows. */
for (const [lang, id, line] of [
  ["ru", "IN-00-02", "Timur"],
  ["kk", "IN-09-06", "Dear Sir or Madam"],
  ["ru", "IN-04-06", "Guess what"],
  ["ru", "IN-R4-01", "Dana"],
  ["ru", "UP-00-01", "Ellie"],
  ["kk", "UP-04-06", "I am writing to complain"],
  ["ru", "UP-07-06", "Sam"],
] as const)
  test(`practice of ${id} opens on the ${lang} site in English`, async ({ page }, info) => {
    const now = page.locator(".lw.now");
    await page.goto(`/${lang}/app/lesson/${id}`);
    await now.getByRole("button", { name: "Start", exact: true }).click();
    await expect(now.getByText(line).first()).toBeVisible();
    if (process.env.SHOTS) await page.waitForTimeout(900).then(() => page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-${id}.png` }));
    expect((await page.locator(".lw-board").innerText()).replace(/Әже/g, "")).not.toMatch(/[а-яёәғқңөұүһі]/i);
    await page.getByRole("button", { name: "I've read it" }).click();
    await expect(now.getByRole("button", { name: "Show the story" })).toBeVisible();
    await expect(now.locator("button")).not.toHaveCount(1);
  });

/** Whole lessons, answered from their own content: every right answer must be accepted on the screen. */
for (const id of ["IN-05-03", "IN-09-04", "IN-R5-01", "UP-00-02", "UP-05-02", "UP-09-04", "UP-R5-01"])
  test(`the whole of ${id} can be done`, async ({ page }, info) => {
    const { steps } = LESSON_PRACTICE[id]!;
    const now = page.locator(".lw.now");
    const pick = (name: string) => now.getByRole("button", { name, exact: true }).click();
    const write = async (text: string) => {
      await now.getByPlaceholder("Write in English…").fill(text);
      await pick("Check");
      await pick("Next");
    };
    await page.goto(`/ru/app/lesson/${id}`);
    await pick("Start");
    await page.getByRole("button", { name: "I've read it" }).click();
    const choose = async (list: typeof steps.choose) => {
      for (const t of list) {
        await pick(String(t.options.find((o) => o.ok)!.text));
        await pick("Next");
      }
    };
    await choose(steps.understand);
    await page.getByRole("button", { name: "Got it, on to the tasks" }).click();
    await choose(steps.choose);
    for (const t of steps.build) {
      // The longest tile that fits comes first: «the» before «the lake» would be a dead end.
      let left = t.answer.replace(/[.,!?]/g, "").toLowerCase();
      const tiles = [...t.tiles].sort((a, b) => b.length - a.length);
      while (left.trim()) {
        const w = tiles.find((x) => (left + " ").startsWith(x.toLowerCase() + " "))!;
        tiles.splice(tiles.indexOf(w), 1);
        await now.getByRole("button", { name: w, exact: true }).and(page.locator(":enabled")).last().click();
        left = left.slice(w.length).trim();
      }
      await pick("Check");
      await pick("Next");
    }
    for (const t of steps.fix) await write(t.accept[0]!);
    for (const t of steps.talk) await write(t.model);
    await expect(now.getByText("Lesson complete!")).toBeVisible();
    await expect(now.getByText("no mistakes were found")).toBeVisible();
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${info.project.name}-${id}-end.png` });
  });
