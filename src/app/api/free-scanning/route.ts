const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term"];

function cleanText(value: unknown, limit: number) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

export async function POST(request: Request) {
  const webhook = process.env.SCANNING_LEAD_WEBHOOK_URL;
  if (!webhook) return new Response(null, { status: 503 });

  const body = await request.json().catch(() => null);
  const parentName = cleanText(body?.parentName, 100);
  const phone = cleanText(body?.phone, 30).replace(/ /g, "");
  const grade = cleanText(body?.grade, 2);
  if (!parentName || !/^\+?[0-9]{10,15}$/.test(phone) || !/^(?:[5-9]|10)$/.test(grade)) {
    return new Response(null, { status: 400 });
  }

  const attribution = Object.fromEntries(
    campaignKeys.map((key) => [key, cleanText(body?.attribution?.[key], 120)]),
  );

  try {
    const result = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ parentName, phone, grade, attribution, source: "free-scanning" }),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (result.ok) return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 502 });
  }
  return new Response(null, { status: 502 });
}
