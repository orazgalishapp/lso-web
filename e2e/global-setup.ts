import { request, type FullConfig } from "@playwright/test";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createAccount, ROLES, statePath, type Role } from "./accounts";

/**
 * Keeps one signed-in account per role between runs (e2e/.auth, not in git), because the local API allows only
 * 20 sign-ups and 20 logins per hour from one address. Order: saved session still valid → log in → sign up.
 */
export default async function globalSetup(config: FullConfig) {
  const baseURL = config.projects[0].use.baseURL!;
  mkdirSync("e2e/.auth", { recursive: true });
  for (const role of ROLES) await ensure(baseURL, role);
}

async function ensure(baseURL: string, role: Role) {
  const credFile = `e2e/.auth/${role}.json`;
  const state = statePath(role);
  if (existsSync(state)) {
    const ctx = await request.newContext({ baseURL, storageState: state });
    const ok = (await ctx.get("/api/v1/me")).ok();
    await ctx.dispose();
    if (ok) return;
  }
  const ctx = await request.newContext({ baseURL });
  if (existsSync(credFile)) {
    const { email, password } = JSON.parse(readFileSync(credFile, "utf8"));
    const res = await ctx.post("/api/v1/auth/email/login", { headers: { "X-LSO-Client": "web" }, data: { email, password } });
    if (res.ok()) {
      await ctx.storageState({ path: state });
      await ctx.dispose();
      return;
    }
  }
  const account = await createAccount(ctx, role);
  writeFileSync(credFile, JSON.stringify(account));
  await ctx.storageState({ path: state });
  await ctx.dispose();
}
