import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests against a local API (~/lso-api: docker compose up -d, npm run db:migrate, npm run db:seed,
 * npm run dev with DEV_SHOW_CODES=true). The site runs on port 3100 so it doesn't clash with `npm run dev`.
 */
const PORT = Number(process.env.LSO_E2E_PORT ?? 3100);

export default defineConfig({
  testDir: "e2e",
  globalSetup: "./e2e/global-setup.ts",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure", locale: "ru-RU", timezoneId: "Asia/Almaty" },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 375, height: 812 } } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `npx next dev --port ${PORT}`,
    url: `http://localhost:${PORT}/ru`,
    reuseExistingServer: true,
    timeout: 180_000,
    env: { LSO_API_URL: process.env.LSO_API_URL ?? "http://localhost:3001" },
  },
});
