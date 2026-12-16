export async function readJson(request: Request, maxBytes: number): Promise<Record<string, unknown>> {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  const sameOrigin = fetchSite === "same-origin" ||
    origin === new URL(request.url).origin ||
    origin === process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (origin && !sameOrigin) {
    throw new Error("Invalid origin");
  }
  if (fetchSite === "cross-site" ||
      request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    throw new Error("Invalid request");
  }

  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        throw new Error("Body too large");
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
  const data: unknown = JSON.parse(body + decoder.decode());
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Invalid body");
  }
  return data as Record<string, unknown>;
}
