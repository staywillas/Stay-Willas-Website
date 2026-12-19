/**
 * Copies an ad-landing-page lead to a Google Sheet through a Google Apps Script web app.
 * Setup guide: google-sheet-guide.html (outside the project). Does nothing until both
 * GOOGLE_SHEET_WEBHOOK_URL and GOOGLE_SHEET_WEBHOOK_SECRET are set. Never throws: the lead
 * is already saved in the database and emailed, so a sheet failure is only logged.
 */

export type SheetLead = {
  page: string;
  name?: string;
  phone: string;
  checkIn?: string | Date;
  checkOut?: string | Date;
  guests?: number | string;
  villa?: string;
  /** The stored lead message ("Landing page: … | Form: hero | Occasion: …"). */
  message?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  gclid?: string;
  leadId: string;
};

function day(value?: string | Date) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toISOString().slice(0, 10);
}

function pick(message: string | undefined, label: string) {
  return message?.match(new RegExp(`${label}: ([^|]+)`))?.[1]?.trim() ?? "";
}

export async function sendLeadToSheet(lead: SheetLead): Promise<void> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_WEBHOOK_SECRET;
  if (!url || !secret) return;

  try {
    // Apps Script answers with a redirect to the result; fetch follows it by default.
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        page: lead.page,
        name: lead.name ?? "",
        phone: lead.phone,
        checkIn: day(lead.checkIn),
        checkOut: day(lead.checkOut),
        guests: lead.guests ?? "",
        occasion: pick(lead.message, "Occasion"),
        villa: lead.villa ?? "",
        form: pick(lead.message, "Form"),
        utmSource: lead.utmSource,
        utmMedium: lead.utmMedium,
        utmCampaign: lead.utmCampaign,
        utmTerm: lead.utmTerm,
        gclid: lead.gclid,
        leadId: lead.leadId,
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!response.ok || !result?.ok) {
      console.error(`Google Sheet lead copy failed (${response.status}): ${result?.error ?? "no JSON reply"}`);
    }
  } catch (err) {
    console.error("Google Sheet lead copy failed:", err);
  }
}
