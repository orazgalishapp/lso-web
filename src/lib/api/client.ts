import type { components } from "./schema";
/**
 * Browser client for lso-api. Requests go to this site's `/api/v1/*`, which Next rewrites to the API
 * (next.config.ts), so the httpOnly session cookie is first-party. Contract: ~/lso-api/openapi/openapi.yaml.
 */

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    readonly params: Record<string, unknown> = {},
  ) {
    super(code);
  }
}

export async function api<T>(path: string, init: { method?: string; body?: unknown; headers?: Record<string, string> } = {}): Promise<T> {
  const method = init.method ?? (init.body === undefined ? "GET" : "POST");
  let res: Response;
  try {
    res = await fetch(`/api/v1${path}`, {
      method,
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        "X-LSO-Client": "web",
        ...(init.body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...init.headers,
      },
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    });
  } catch {
    throw new ApiError(0, "network");
  }
  const text = await res.text();
  const data = text ? safeJson(text) : null;
  if (!res.ok) {
    const err = (data as { error?: { code?: string; params?: Record<string, unknown>; fields?: { field: string; code: string }[] } } | null)?.error;
    // 5xx from the rewrite itself (API not running) has no JSON body. Field errors travel as params.fields.
    const params = { ...(err?.params ?? {}), ...(err?.fields ? { fields: err.fields } : {}) };
    throw new ApiError(res.status, err?.code ?? (res.status >= 500 ? "service_unavailable" : "unknown"), params);
  }
  return data as T;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- types used by the site
// Generated from ~/lso-api/openapi/openapi.yaml (`npm run api:types`). Never edit schema.d.ts by hand.

export type Schemas = components["schemas"];
export type ErrorCode = Schemas["ErrorCode"];
export type Role = Schemas["Role"];
export type Me = Schemas["Me"];
export type Challenge = Schemas["Challenge"];
export type NextStep = Schemas["NextStep"];
export type SignedIn = Schemas["SignedIn"];
export type Booking = Schemas["Booking"];
export type LessonOffer = Schemas["LessonOffer"];
export type BookingStatus = Schemas["BookingStatus"];
/** Students pay the tutor directly (UiLearn never holds this money). Kaspi details only for this lesson's student. */
export type BookingPayment = Booking["payment"];
export type TutorPaymentMethod = Schemas["TutorPaymentMethod"];
/** The tutor's own profile: price, Kaspi details and the UiLearn subscription (14 673 ₸/month). */
export type MyTutorProfile = Schemas["MyTutorProfile"];
/** The student's sets of lessons with Асель: nothing is charged automatically. */
export type StudentPlan = Schemas["StudentPlan"];
/** A tutor's lesson plan (school template: always 5 stages). The student gets only goal, slides and words. */
export type LessonPlanContent = Schemas["LessonPlanContent"];
export type PlanStage = LessonPlanContent["stages"][number];
/** Plan levels the site offers (the API stores any string). */
export type PlanLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export const asPlanLevel = (v: string | null): PlanLevel | null => (v && ["A1", "A2", "B1", "B2", "C1"].includes(v) ? (v as PlanLevel) : null);
export type LessonPlanSummary = Schemas["LessonPlanSummary"];
export type CourseLessonSummary = Schemas["CourseLessonSummary"];
export type CourseLesson = Schemas["CourseLesson"];
export type CoursePath = Schemas["CoursePath"];
export type StudentProfile = Schemas["StudentProfile"];
export type StudySet = Schemas["StudySet"];
export type StudySetInput = Schemas["StudySetInput"];
export type LessonPlan = Schemas["LessonPlan"];
export type LessonPlanInput = Schemas["LessonPlanInput"];
/** A tutor in the catalogue (first name only). */
export type TutorCard = Schemas["TutorCard"];
export type TutorSlots = { timezone: string; from: string; to: string; durationMin: number; slots: string[] };
/** Week template: 1 = Monday … 7 = Sunday, "HH:MM" Kazakhstan time ("24:00" = end of day). */
export type AvailabilityRule = Schemas["AvailabilityRule"];
export type TutorSchedule = Schemas["TutorSchedule"];
export type LessonTicket = Schemas["LessonJoinTicket"];

/** Real lesson ids are UUIDs; the demo ones look like "L-1041". */
export const isRealLessonId = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

// ---------------------------------------------------------------- sign-in flow (between the form and the code page)

const CHALLENGE_KEY = "lso_challenge";
/** A code was sent; `contact` is the phone or email it went to (shown on the code screen, kept in this tab only). */
export type PendingChallenge = Challenge & { contact: string };
export const savePendingChallenge = (c: PendingChallenge) => sessionStorage.setItem(CHALLENGE_KEY, JSON.stringify(c));
export function readPendingChallenge(): PendingChallenge | null {
  try {
    return JSON.parse(sessionStorage.getItem(CHALLENGE_KEY) ?? "null");
  } catch {
    return null;
  }
}
export const clearPendingChallenge = () => sessionStorage.removeItem(CHALLENGE_KEY);
