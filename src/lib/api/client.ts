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

export type Role = "student" | "tutor" | "methodist" | "admin" | "company_hr";

export type Me = { id: string; displayName: string; roles: Role[] };

export type Challenge = {
  challengeId: string;
  /** Where the code went: SMS or email. */
  channel: "sms" | "email";
  purpose: "signup" | "login" | "password_reset";
  destinationMasked: string;
  codeLength: number;
  resendAfterSec: number;
  /** Local testing only (DEV_SHOW_CODES on the API). */
  devCode?: string;
};

export type NextStep = { kind: "onboarding" | "test" | "checkout" | "tutor_apply" | "app" | "tutor_home" | "admin_home" | "restore_account" | "accept_terms"; planCode?: string };

export type SignedIn = { result: "signed_in"; user: Me; next: NextStep; accountExisted: boolean };

export type Booking = {
  id: string;
  kind: string;
  status: string;
  startsAt: string;
  endsAt: string;
  myRole: "student" | "tutor";
  counterpart: { id: string; displayName: string };
  room: { opensAt: string; closesAt: string };
  recording: { mine: boolean | null; theirs: boolean | null; allowed: boolean };
  /** The tutor's plan for this lesson; null until picked. */
  plan: { id: string; title: string } | null;
  cancelledAt: string | null;
  lateCancel: boolean;
  payment: BookingPayment;
};

/** Students pay the tutor directly (UiLearn never holds this money). Kaspi details only for this lesson's student. */
export type TutorPaymentMethod = "kaspi_transfer" | "kaspi_pay";
export type BookingPayment = {
  priceKzt: number | null;
  methods: TutorPaymentMethod[];
  kaspiPhone: string | null;
  kaspiPayUrl: string | null;
  studentPaidAt: string | null;
  tutorReceivedAt: string | null;
};

/** The tutor's own profile: price, Kaspi details and the UiLearn subscription (14 673 ₸/month). */
export type MyTutorProfile = {
  status: "applicant" | "approved" | "suspended" | "disabled";
  bio: string;
  lessonPriceKzt: number | null;
  kaspiPhone: string | null;
  kaspiPayUrl: string | null;
  subscription: { status: "active" | "expiring" | "expired" | "none"; paidUntil: string | null; priceKzt: number };
};

/** A tutor's lesson plan (school template: always 5 stages). The student gets only goal, slides and words. */
export type PlanStage = { say: string[]; student: string; keys: string[] };
export type LessonPlanContent = {
  goal: string;
  stages: PlanStage[];
  slides: { title: string; lines: string[] }[];
  vocab: { en: string; tr: string }[];
  checklist: string[];
  homework: string[];
};
export type PlanLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export type LessonPlanSummary = {
  id: string;
  title: string;
  level: PlanLevel | null;
  counts: { slides: number; words: number };
  createdAt: string;
  updatedAt: string;
};
export type LessonPlan = LessonPlanSummary & { content: LessonPlanContent };
export type LessonPlanInput = { title: string; level: PlanLevel | null; content: LessonPlanContent };

/** A tutor in the catalogue (first name only). */
export type TutorCard = { id: string; displayName: string; bio: string; nextSlotAt: string | null; lessonPriceKzt: number | null; paymentMethods: TutorPaymentMethod[] };
export type TutorSlots = { timezone: string; from: string; to: string; durationMin: number; slots: string[] };
/** Week template: 1 = Monday … 7 = Sunday, "HH:MM" Kazakhstan time ("24:00" = end of day). */
export type AvailabilityRule = { weekday: number; start: string; end: string };
export type TutorSchedule = { timezone: string; rules: AvailabilityRule[]; timeOff: { id: string; startsAt: string; endsAt: string }[] };

export type LessonTicket = { serverUrl: string; token: string; roomName: string; expiresAt: string; bookingId: string; role: "student" | "tutor" };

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
