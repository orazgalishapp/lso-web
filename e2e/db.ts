import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";

/**
 * Test-only shortcuts in the LOCAL API database (docker compose in ~/lso-api), for states the site
 * cannot create by itself: an approved tutor with a paid subscription, a lesson in the past, an admin.
 * Never pointed at a real server.
 */
export function sql(query: string): string {
  return execFileSync(
    "docker",
    ["compose", "-f", join(homedir(), "lso-api", "docker-compose.yml"), "exec", "-T", "postgres", "psql", "-U", "lso", "-d", process.env.LSO_E2E_DB ?? "lso", "-tAc", query],
    { encoding: "utf8" },
  ).trim();
}

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
export const userId = (email: string) => sql(`select id from users where email = ${q(email)}`);

/** Approve a tutor and mark the UiLearn subscription paid for 30 days. */
export function approveTutor(email: string) {
  sql(`update tutor_profiles set status = 'approved', subscription_paid_until = now() + interval '30 days' where user_id = ${q(userId(email))}`);
}

export function makeAdmin(email: string) {
  const id = userId(email);
  sql(`insert into user_roles (user_id, role) select ${q(id)}, 'admin' where not exists (select 1 from user_roles where user_id = ${q(id)} and role = 'admin')`);
}

/** A 50-minute lesson between the two; `hoursFromNow` < 0 puts it in the past (finished). Returns the booking id. */
export function addLesson(studentEmail: string, tutorEmail: string, hoursFromNow: number, status = hoursFromNow < 0 ? "completed" : "booked") {
  const start = `now() + interval '${hoursFromNow} hours'`;
  return sql(
    `insert into bookings (student_id, tutor_id, starts_at, ends_at, status, room_name) values (${q(userId(studentEmail))}, ${q(userId(tutorEmail))}, ${start}, ${start} + interval '50 minutes', ${q(status)}, 'e2e-' || gen_random_uuid()) returning id`,
  ).split("\n")[0];
}
