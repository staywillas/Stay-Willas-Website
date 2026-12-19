"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/session";
import { sendAdminLeadNotification } from "@/lib/lead-notifications";
import { format } from "date-fns";
import type { LeadAttribution } from "@/lib/angle-house-measurement";
import { sendLeadToSheet } from "@/lib/lead-sheet";

export async function submitInquiry(formData: {
  name: string;
  email: string;
  phone: string;
  message: string;
  villaId?: string;
  type?: "GUEST" | "OWNER" | "BOOKING_LEAD";
}) {
  try {
    // Input sanitization & boundary validation
    const name = (formData.name || "").trim().slice(0, 100);
    const email = (formData.email || "").trim().slice(0, 150);
    const phone = (formData.phone || "").trim().slice(0, 30);
    const message = (formData.message || "").trim().slice(0, 2000);

    if (!name || !phone) {
      throw new Error("Name and phone number are required.");
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email,
        phone,
        message,
        villaId: formData.villaId || null,
        type: formData.type || "GUEST",
      },
    });

    // Optional: resolve villa name if villaId is present
    let villaName = "";
    if (formData.villaId) {
      try {
        const v = await prisma.villa.findUnique({
          where: { id: formData.villaId },
          select: { name: true }
        });
        if (v) villaName = v.name;
      } catch {}
    }

    const isOwner = (formData.type || "GUEST") === "OWNER";
    const isBookingLead = (formData.type || "GUEST") === "BOOKING_LEAD";
    const isCallback = name === "Phone Callback Request";
    const leadType = isOwner 
      ? "PARTNER_APPLICATION" 
      : isBookingLead
      ? "CALLBACK_REQUEST"
      : isCallback 
      ? "CALLBACK_REQUEST" 
      : "GENERAL_INQUIRY";

    sendAdminLeadNotification({
      type: leadType,
      name,
      phone,
      email: email && email !== "no-email@staywillas.com" ? email : undefined,
      villaName: villaName || undefined,
      message,
    }).catch(err => console.error("❌ Failed to dispatch admin inquiry email:", err));

    // Revalidate the admin dashboard so the new inquiry shows up instantly
    try {
      revalidatePath("/admin");
    } catch {}
    
    return { success: true, inquiryId: inquiry.id };
  } catch (error: any) {
    console.error("Failed to submit inquiry:", error);
    throw new Error(error.message || "Failed to submit inquiry to the database");
  }
}

export type CaptureBookingLeadResult =
  | {
      success: true;
      /** Null when the submission was silently ignored as spam: do not fire a conversion. */
      leadId: string | null;
      /** Honeypot filled or submitted too fast: nothing was saved or emailed. */
      ignored?: true;
      /** Same phone is over the repeat limit: leadId is its latest lead; do not fire a conversion. */
      duplicate?: true;
      error?: undefined;
    }
  | { success: false; error: string; leadId?: undefined };

/** Submissions faster than this after the form mounted are treated as bots. */
const LP_MIN_FILL_MS = 3000;
/** One phone can send this many /lp leads per window; the daily cap applies on top. */
const LP_REPEAT_WINDOW_MS = 5 * 60 * 1000;
const LP_REPEAT_CAP = 3;
const LP_DAILY_WINDOW_MS = 24 * 60 * 60 * 1000;
const LP_DAILY_CAP = 5;

/** 10-digit Indian mobile (starts 6-9) after stripping +91 / 0, else null. */
function normaliseIndianMobile(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/**
 * Automatically captures a booking lead when a user submits their contact info or reserves for any villa
 */
export async function captureBookingLead(data: {
  name: string;
  phone: string;
  email?: string;
  villaName: string;
  villaId?: string;
  checkIn?: string | Date;
  checkOut?: string | Date;
  guests?: number | string;
  totalPrice?: number | string;
  couponCode?: string;
  addOns?: string[];
  message?: string;
  attribution?: LeadAttribution;
  /** Spam signals from the /lp form; only checked for /lp/ leads. */
  spam?: { honeypot?: string; elapsedMs?: number };
}): Promise<CaptureBookingLeadResult> {
  try {
    const name = (data.name || "").trim().slice(0, 100);
    const phone = (data.phone || "").trim().slice(0, 30);
    const email = (data.email || "N/A").trim().slice(0, 150);
    const villaName = (data.villaName || "").trim().slice(0, 100);

    if (!name || !phone) {
      return { success: false, error: "Name and phone are required." };
    }

    const checkInStr = data.checkIn ? (data.checkIn instanceof Date ? format(data.checkIn, "dd MMM yyyy") : String(data.checkIn)) : null;
    const checkOutStr = data.checkOut ? (data.checkOut instanceof Date ? format(data.checkOut, "dd MMM yyyy") : String(data.checkOut)) : null;
    const datesDetail = checkInStr && checkOutStr ? ` | Dates: ${checkInStr} to ${checkOutStr}` : "";
    const guestsDetail = data.guests ? ` | Guests: ${data.guests}` : "";
    const priceDetail = data.totalPrice ? ` | Price: ₹${typeof data.totalPrice === "number" ? data.totalPrice.toLocaleString("en-IN") : data.totalPrice}` : "";
    const attribution = data.attribution;
    const sourceDetail = attribution
      ? Object.entries({
          source: attribution.utmSource,
          medium: attribution.utmMedium,
          campaign: attribution.utmCampaign,
          term: attribution.utmTerm,
          gclid: attribution.gclid,
          gbraid: attribution.gbraid,
          wbraid: attribution.wbraid,
          landing: attribution.landingPath,
        })
          .filter(([, value]) => typeof value === "string" && value.length > 0)
          .map(([key, value]) => `${key}=${String(value).replace(/[\r\n|]/g, " ").slice(0, 200)}`)
          .join(" | ")
      : "";
    const isKhopoliAdsLead = attribution?.landingPath === "/ads/khopoli";
    // /lp/<slug> Google Ads landing pages: label the source and wait for the email (see below).
    const lpSlug = attribution?.landingPath?.match(/^\/lp\/([a-z0-9-]+)/)?.[1];
    const isAdsLead = isKhopoliAdsLead || Boolean(lpSlug);
    const sourceLabel = isKhopoliAdsLead ? "Lead source: Ads/khopoli. " : lpSlug ? `Lead source: Ads LP ${lpSlug}. ` : "";

    // Spam protection for /lp/ ad leads. Bots get a success-looking answer and learn nothing.
    if (lpSlug) {
      const honeypot = (data.spam?.honeypot || "").trim();
      const elapsedMs = Number(data.spam?.elapsedMs);
      if (honeypot || !Number.isFinite(elapsedMs) || elapsedMs < LP_MIN_FILL_MS) {
        console.warn(`Ignored /lp/${lpSlug} lead: ${honeypot ? "honeypot filled" : "submitted too fast"}.`);
        return { success: true, leadId: null, ignored: true };
      }

      const mobile = normaliseIndianMobile(phone);
      if (!mobile) {
        return { success: false, error: "Enter a valid 10-digit Indian mobile number." };
      }

      // LP leads are stored as "+91 <10 digits>"; match on the last 10 digits.
      const now = Date.now();
      const recent = await prisma.inquiry.findMany({
        where: {
          type: "BOOKING_LEAD",
          phone: { endsWith: mobile },
          createdAt: { gte: new Date(now - LP_DAILY_WINDOW_MS) },
        },
        select: { id: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: LP_DAILY_CAP,
      });
      const latest = recent[0];
      const inRepeatWindow = recent.filter((lead) => lead.createdAt.getTime() > now - LP_REPEAT_WINDOW_MS).length;
      if (latest && (inRepeatWindow >= LP_REPEAT_CAP || recent.length >= LP_DAILY_CAP)) {
        return { success: true, leadId: latest.id, duplicate: true };
      }
    }

    // /lp/ messages carry only the page, form and occasion, so add the dates, guests and villa for the admin list.
    const lpDetail = lpSlug && data.message ? `${datesDetail}${guestsDetail}${villaName ? ` | Villa: ${villaName}` : ""}` : "";
    const baseMessage = data.message ? `${data.message}${lpDetail}` : `Direct Booking Lead for ${villaName}.${datesDetail}${guestsDetail}${priceDetail}`;
    const storedMessage = `${sourceLabel}${baseMessage}${sourceDetail ? ` | Attribution: ${sourceDetail}` : ""}`.slice(0, 2000);

    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        phone,
        email,
        message: storedMessage,
        villaId: data.villaId || null,
        type: "BOOKING_LEAD",
      },
    });

    // Trigger instant high-intent email notification to staywillas@gmail.com
    const notification = sendAdminLeadNotification({
      type: isKhopoliAdsLead ? "ADS_LANDING_PAGE_LEAD" : "BOOKING_GATE_LEAD",
      name,
      phone,
      email: email !== "N/A" ? email : undefined,
      villaName,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      guests: data.guests,
      totalPrice: data.totalPrice,
      couponCode: data.couponCode,
      addOns: data.addOns,
      message: storedMessage,
    });

    // /lp/ leads also go to the Google Sheet (no-op until its env vars are set). Runs alongside the email.
    const sheetCopy = lpSlug
      ? sendLeadToSheet({
          page: lpSlug,
          name,
          phone,
          checkIn: data.checkIn,
          checkOut: data.checkOut,
          guests: data.guests,
          villa: villaName,
          message: data.message,
          utmSource: attribution?.utmSource,
          utmMedium: attribution?.utmMedium,
          utmCampaign: attribution?.utmCampaign,
          utmTerm: attribution?.utmTerm,
          gclid: attribution?.gclid,
          leadId: inquiry.id,
        })
      : Promise.resolve();

    // Ad leads wait for the email so a serverless host can't freeze the function before it is sent.
    if (isAdsLead) {
      try {
        const emailResult = await notification;
        if (!emailResult.success) {
          console.error("Failed to send ads lead email to Stay Willas.");
        }
      } catch (err) {
        console.error("Failed to dispatch ads lead email:", err);
      }
    } else {
      notification.catch(err => console.error("❌ Failed to dispatch booking gate lead email:", err));
    }
    await sheetCopy;

    try {
      revalidatePath("/admin");
    } catch {}

    return { success: true, leadId: inquiry.id };
  } catch (error: any) {
    console.error("Failed to capture booking lead:", error);
    return { success: false, error: error?.message || "Failed to capture booking lead" };
  }
}

export async function getInquiries(type?: "GUEST" | "OWNER" | "BOOKING_LEAD") {
  try {
    // Only authenticated admin can view private customer leads & inquiries
    await requireAdminSession();

    const inquiries = await prisma.inquiry.findMany({
      where: type ? { type } : {},
      orderBy: { createdAt: "desc" },
    });
    return inquiries;
  } catch (error) {
    console.error("Unauthorized or failed to fetch inquiries:", error);
    return [];
  }
}

export async function deleteInquiry(id: string) {
  try {
    // Only authenticated admin can delete leads
    await requireAdminSession();

    await prisma.inquiry.delete({
      where: { id },
    });
    revalidatePath("/admin");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete inquiry:", error);
    return { success: false, error: error.message || "Failed to delete lead" };
  }
}


