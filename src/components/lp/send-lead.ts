import type { captureBookingLead, CaptureBookingLeadResult } from "@/app/actions/inquiry";

/** Sends the form to /api/lp-lead, which runs the same captureBookingLead as the website. Throws on a network or server error. */
export async function sendLpLead(data: Parameters<typeof captureBookingLead>[0]): Promise<CaptureBookingLeadResult> {
  const response = await fetch("/api/lp-lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Lead request failed (${response.status})`);
  return response.json();
}
