import { NextResponse } from "next/server";
import { captureBookingLead } from "@/app/actions/inquiry";

/** Text from the form. The lead email puts it into HTML as it is, so < and > are taken out here. */
const text = (value: unknown, max: number) => (typeof value === "string" ? value.replace(/[<>]/g, "").slice(0, max) : undefined);

/** True when the browser says the request came from this site (server actions have the same check built in). */
function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return Boolean(origin && host) && new URL(origin!).host === host;
  } catch {
    return false;
  }
}

/** Lead form of the /lp ad pages. They run outside the App Router, so they can't call the server action directly. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 10_000) throw new Error("too large");
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  const from = (body.attribution && typeof body.attribution === "object" ? body.attribution : {}) as Record<string, unknown>;
  const spam = (body.spam && typeof body.spam === "object" ? body.spam : {}) as Record<string, unknown>;
  const landingPath = text(from.landingPath, 200);
  // Only /lp leads: the spam checks in captureBookingLead depend on this path.
  if (!landingPath || !/^\/lp\/[a-z0-9-]+/.test(landingPath)) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  const result = await captureBookingLead({
    name: text(body.name, 100) ?? "",
    phone: text(body.phone, 30) ?? "",
    villaName: text(body.villaName, 200) ?? "",
    checkIn: text(body.checkIn, 30),
    checkOut: text(body.checkOut, 30),
    guests: text(body.guests, 30),
    message: text(body.message, 1000),
    attribution: {
      utmSource: text(from.utmSource, 200),
      utmMedium: text(from.utmMedium, 200),
      utmCampaign: text(from.utmCampaign, 200),
      utmTerm: text(from.utmTerm, 200),
      gclid: text(from.gclid, 500),
      gbraid: text(from.gbraid, 500),
      wbraid: text(from.wbraid, 500),
      landingPath,
    },
    spam: { honeypot: text(spam.honeypot, 200), elapsedMs: typeof spam.elapsedMs === "number" ? spam.elapsedMs : undefined },
  });
  return NextResponse.json(result);
}
