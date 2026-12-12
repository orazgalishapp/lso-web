// Fails when src/lib/api/schema.d.ts is older than ~/lso-api/openapi/openapi.yaml.
// Fix: npm run api:types, then npx tsc --noEmit (new error codes then need texts in messages.ts).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const out = join(mkdtempSync(join(tmpdir(), "api-types-")), "schema.d.ts");
execFileSync("npx", ["openapi-typescript", "../lso-api/openapi/openapi.yaml", "-o", out], { stdio: "ignore" });
if (readFileSync(out, "utf8") !== readFileSync("src/lib/api/schema.d.ts", "utf8")) {
  console.error("API types are out of date: run `npm run api:types`.");
  process.exit(1);
}
console.log("API types match openapi.yaml");
