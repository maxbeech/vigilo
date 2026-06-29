import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/v1/traces
 * Lightweight trace ingest endpoint compatible with the Vigilo SDK and OpenTelemetry HTTP exporter.
 *
 * In production this would validate the API key against Turso, persist the trace spans,
 * and update per-agent metrics. This scaffold returns 202 Accepted so SDK integration
 * and end-to-end tests can be validated before the database layer is wired up.
 */
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer vg_")) {
    return NextResponse.json({ error: "Unauthorized — include a valid Bearer token starting with vg_" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Body must be a JSON object" }, { status: 400 });
  }

  // TODO: persist spans to Turso and fan out metric updates
  return NextResponse.json({ status: "accepted", received_at: new Date().toISOString() }, { status: 202 });
}

/** GET /api/v1/traces — health check for the ingest endpoint */
export async function GET() {
  return NextResponse.json({ status: "ok", version: "1.0.0" });
}
