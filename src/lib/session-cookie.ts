/** The API's httpOnly session cookie (~/lso-api, session.service.ts). The site only looks at whether it is there. */
export const SESSION_COOKIE = "lso_session";
/** /login?expired=1 — the cabinet found the session dead; the proxy removes the cookie. */
export const EXPIRED_PARAM = "expired";
