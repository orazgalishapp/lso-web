import { ApiError } from "@/lib/api/client";

/**
 * «Скачать мои данные»: POST /v1/me/data-export returns a ZIP. The file is built in memory and saved
 * through a temporary link, so nothing about the person appears in a URL or in storage.
 */
export async function downloadMyData() {
  let res: Response;
  try {
    res = await fetch("/api/v1/me/data-export", { method: "POST", credentials: "same-origin", headers: { "X-LSO-Client": "web" } });
  } catch {
    throw new ApiError(0, "network");
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: { code?: string; params?: Record<string, unknown> } } | null;
    const retry = Number(res.headers.get("Retry-After"));
    throw new ApiError(res.status, body?.error?.code ?? "unknown", { ...(body?.error?.params ?? {}), ...(retry ? { retryAfterSec: retry } : {}) });
  }
  const blob = await res.blob();
  const name = /filename="([^"]+)"/.exec(res.headers.get("Content-Disposition") ?? "")?.[1] ?? "uilearn-my-data.zip";
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
