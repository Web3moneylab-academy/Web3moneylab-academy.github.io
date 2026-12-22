const MAX_BODY_SIZE = 16 * 1024;
const UPSTREAM_TIMEOUT_MS = 10000;

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": origin || "null",
      "Vary": "Origin"
    }
  });
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "";
    const origin = request.headers.get("Origin") || "";
    if (!allowedOrigin || origin !== allowedOrigin) {
      return json({ error: "Origin not allowed" }, 403, allowedOrigin);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        "Access-Control-Allow-Origin": allowedOrigin,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin"
      }});
    }
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, allowedOrigin);
    if (!request.headers.get("Content-Type")?.toLowerCase().includes("application/json")) {
      return json({ error: "JSON required" }, 415, allowedOrigin);
    }

    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > MAX_BODY_SIZE) return json({ error: "Request too large" }, 413, allowedOrigin);
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_SIZE) {
      return json({ error: "Request too large" }, 413, allowedOrigin);
    }

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid JSON" }, 400, allowedOrigin);
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return json({ error: "A JSON object is required" }, 400, allowedOrigin);
    }

    const clean = value => typeof value === "string" ? value.trim() : "";
    const payload = {
      business: clean(data.business).slice(0, 120),
      category: clean(data.category).slice(0, 40),
      name: clean(data.name).slice(0, 100),
      phone: clean(data.phone).slice(0, 30),
      message: clean(data.message).slice(0, 3000)
    };
    if (!payload.business || !payload.name || !payload.phone || !payload.message) {
      return json({ error: "Please complete all required fields" }, 400, allowedOrigin);
    }
    if (!env.MAKE_WEBHOOK_URL) {
      return json({ error: "Automation is not configured" }, 503, allowedOrigin);
    }

    try {
      const upstream = await fetch(env.MAKE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
      });
      if (!upstream.ok) return json({ error: "Could not forward enquiry" }, 502, allowedOrigin);
      return json({ success: true }, 200, allowedOrigin);
    } catch {
      return json({ error: "Automation service unavailable" }, 502, allowedOrigin);
    }
  }
};
