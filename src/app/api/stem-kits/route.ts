import { STEM_KITS } from "@/data/site-data";

const leadIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parentName = typeof body?.parentName === "string" ? body.parentName.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim().replace(/ /g, "") : "";
  const kit = STEM_KITS.find((item) => item.id === body?.kitId);
  const leadId = body?.leadId;

  if (
    typeof leadId !== "string" || !leadIdPattern.test(leadId) ||
    !parentName || parentName.length > 100 || !/^\+?[0-9]{10,15}$/.test(phone) ||
    (!kit && body?.kitId !== "all")
  ) {
    return new Response(null, { status: 400 });
  }

  const url = process.env.STEM_KIT_ENQUIRY_WEBHOOK_URL;
  if (!url) return new Response(null, { status: 503 });

  const headers = new Headers({
    "Content-Type": "application/json",
    "Idempotency-Key": leadId,
  });
  const token = process.env.STEM_KIT_ENQUIRY_TOKEN;
  if (token) headers.set("Authorization", `Bearer ${token}`);

  try {
    const result = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        leadId,
        parentName,
        phone,
        kitId: kit?.id ?? "all",
        kitTitle: kit?.title ?? "All STEM kits",
        source: "stem-kits",
        page: body.page === "/courses" ? "/courses" : "/",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (result.ok) return new Response(null, { status: 204 });
  } catch {
    // The form can retry an unchanged enquiry with the same lead ID.
  }
  return new Response(null, { status: 502 });
}
