import type { APIRequestContext } from "@playwright/test";

export const ROLES = ["student", "tutor"] as const;
export type Role = (typeof ROLES)[number];
export const statePath = (role: Role) => `e2e/.auth/${role}.state.json`;

const H = { "X-LSO-Client": "web" };
export type Account = { email: string; password: string; name: string };

const unique = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}@example.kz`;

async function requiredDocs(request: APIRequestContext) {
  const res = await request.get("/api/v1/legal/documents");
  const { items } = (await res.json()) as { items: { kind: string; version: string }[] };
  return items.filter((d) => ["personal_data", "offer", "rules"].includes(d.kind)).map((d) => ({ kind: d.kind, version: d.version }));
}

async function must(res: Awaited<ReturnType<APIRequestContext["post"]>>, what: string) {
  if (!res.ok()) throw new Error(`${what}: ${res.status()} ${await res.text()}`);
  return res;
}

/**
 * Signs up and signs in through the site's /api/v1 (cookies land in this request context).
 * Needs DEV_SHOW_CODES=true on the local API. Students answer the questionnaire unless `onboarded: false`.
 */
export async function createAccount(request: APIRequestContext, role: Role, opts: { onboarded?: boolean; name?: string } = {}): Promise<Account> {
  const account = { email: unique(role), password: "Uilearn-test-2026!", name: opts.name ?? (role === "tutor" ? "Айгерим" : "Данияр") };
  const profile = {
    displayName: account.name,
    birthDate: "1995-05-05",
    explainLang: "ru",
    uiLang: "ru",
    acceptedDocuments: await requiredDocs(request),
    marketingOptIn: false,
    intent: role === "tutor" ? { role: "tutor" } : {},
  };
  const start = await must(await request.post("/api/v1/auth/email/signup", { headers: H, data: { email: account.email, password: account.password, profile } }), "sign-up");
  const challenge = (await start.json()) as { challengeId: string; devCode?: string };
  if (!challenge.devCode) throw new Error("The local API must run with DEV_SHOW_CODES=true");
  await must(await request.post(`/api/v1/auth/challenges/${challenge.challengeId}/verify`, { headers: H, data: { code: challenge.devCode } }), "verify");
  if (role === "student" && opts.onboarded !== false) {
    await must(await request.put("/api/v1/me/onboarding", { headers: H, data: {} }), "onboarding");
  }
  return account;
}
