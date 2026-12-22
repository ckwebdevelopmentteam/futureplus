import { GUIDANCE_GRADES } from "@/app/free-scanning/guidance";

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term"];
const leadIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function cleanText(value: unknown, limit: number) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parentName = cleanText(body?.parentName, 100);
  const phone = cleanText(body?.phone, 30).replace(/ /g, "");
  const grade = typeof body?.grade === "string" ? body.grade.trim() : "";
  const leadId = body?.leadId ?? crypto.randomUUID();
  if (typeof leadId !== "string" || !leadIdPattern.test(leadId) || !parentName || !/^\+?[0-9]{10,15}$/.test(phone) || !GUIDANCE_GRADES.some((value) => String(value) === grade)) {
    return new Response(null, { status: 400 });
  }

  const attribution = Object.fromEntries(
    campaignKeys.map((key) => [key, cleanText(body?.attribution?.[key], 120)]),
  );
  const lead = {
    leadId,
    parentName,
    phone,
    grade,
    attribution,
    ctaPlacement: cleanText(body?.ctaPlacement, 64),
    source: "free-scanning",
    programme: "early-career-discovery",
    submittedAt: new Date().toISOString(),
  };

  const destinations = [
    { name: "backend", url: process.env.SCANNING_LEAD_BACKEND_WEBHOOK_URL || process.env.SCANNING_LEAD_WEBHOOK_URL, token: process.env.SCANNING_LEAD_BACKEND_TOKEN },
    { name: "email", url: process.env.SCANNING_LEAD_EMAIL_WEBHOOK_URL, token: process.env.SCANNING_LEAD_EMAIL_TOKEN },
    { name: "spreadsheet", url: process.env.SCANNING_LEAD_SPREADSHEET_WEBHOOK_URL, token: process.env.SCANNING_LEAD_SPREADSHEET_TOKEN },
  ].filter((destination) => Boolean(destination.url));

  if (destinations.length === 0) return new Response(null, { status: 503 });

  const delivered = await Promise.all(destinations.map(async (destination) => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "Idempotency-Key": `${leadId}:${destination.name}`,
    };
    if (destination.token) headers.Authorization = `Bearer ${destination.token}`;

    try {
      const result = await fetch(destination.url!, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...lead, destination: destination.name }),
        signal: AbortSignal.timeout(8000),
        redirect: "error",
      });
      if (result.ok) return true;
    } catch {
      // The client can retry with the same lead identifier.
    }
    console.error(`Future+ Foundery enquiry delivery failed for ${destination.name}`);
    return false;
  }));

  return new Response(null, { status: delivered.every(Boolean) ? 204 : 502 });
}
