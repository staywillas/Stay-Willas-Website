import { LP_VILLAS } from "./shared";
import type { LpPageConfig } from "./types";

const azure = "/assets/villas/azure-bliss/";
const villa = LP_VILLAS.azureBliss;

/*
 * One villa: Azure Bliss. Villa facts come from its live page (https://www.staywillas.com/villa/azure-bliss,
 * checked 2026-12-19) and src/data/property-editorial.ts.
 * Left out until the business confirms them: Google rating and reviews (no listing known), the 26% weekday
 * offer, weekend rates, the security deposit, events, and the station section (the exact pin is unknown).
 */
export const villasInIgatpuri: LpPageConfig = {
  slug: "villas-in-igatpuri",
  path: "/lp/villas-in-igatpuri",
  meta: {
    title: "Private Pool Villa in Igatpuri for up to 15 Guests | Stay Willas",
    description:
      "Azure Bliss: a 3BHK private pool villa in Igatpuri with mountain views, a lawn and a gazebo. Up to 15 guests, from ₹12,000/night. Get the exact price on WhatsApp.",
  },
  leadLabel: "Igatpuri",
  hero: {
    h1: "Private Pool Villa in Igatpuri, with Mountain Views and a Big Lawn",
    subheading: "The whole 3BHK villa for your group · Up to 15 guests · From ₹12,000/night for up to 10",
    photos: [
      { src: `${azure}IMG_8901.webp`, alt: "Private swimming pool and deck at Azure Bliss, Igatpuri" },
      { src: `${azure}IMG_8887.webp`, alt: "Picnic set out on the Azure Bliss lawn beside the gazebo" },
      { src: `${azure}IMG_8881.webp`, alt: "Aerial view of Azure Bliss among trees, with hills behind" },
    ],
    // Sources: Google Maps (drive time, see "explore" below); live /villa/azure-bliss (private pool, no platform fee);
    // live /faq (starting prices at every villa include on-site caretaker help).
    trustChips: ["Private pool", "~3 hrs from Mumbai", "Book direct, 0% platform fee", "Caretaker on site"],
  },
  form: {
    guestOptions: ["up to 6", "7–10", "11–15"],
    button: "Get Price & Availability",
  },
  villas: [villa],
  sections: [
    { type: "hero" },
    {
      // One villa, so the cards lead to different parts of the page.
      type: "selector",
      heading: "What are you planning?",
      cards: [
        { icon: "👨‍👩‍👧", label: "Family weekend", result: "Azure Bliss: a pool, lawn and gazebo just for your group", target: "azure-bliss" },
        { icon: "🍻", label: "Friends' getaway, up to 15", result: "₹12,000/night for up to 10, then ₹1,200 per extra guest", target: "azure-bliss" },
        { icon: "🔥", label: "Slow evenings outdoors", result: "Bonfire, gazebo and open lawn", target: "evenings" },
        { icon: "🍲", label: "A break from cooking", result: "Meals and a chef on request, veg and Jain too", target: "why-us" },
      ],
    },
    {
      type: "villas",
      heading: "Our Villa in Igatpuri",
      note: "Weekend and holiday prices vary. Get the exact price for your dates on WhatsApp.",
    },
    {
      type: "features",
      id: "why-us",
      heading: "Why stay at Azure Bliss",
      // Sources: live /villa/azure-bliss (first four); live /faq for the last two, which it states for every
      // Stay Willas villa (caretaker; Wi-Fi, power backup, gated parking).
      items: [
        { icon: "🛁", text: "A private pool with loungers. Nothing is shared." },
        { icon: "🏞️", text: "Mountain views and a spacious lawn" },
        { icon: "👥", text: "3 bedrooms and 3 bathrooms, with geysers in all of them" },
        { icon: "🍲", text: "Meals and a chef on request, including veg and Jain" },
        { icon: "👨‍🍳", text: "A caretaker on site to help" },
        { icon: "⚡", text: "Power backup, Wi-Fi and parking" },
      ],
    },
    {
      type: "promo",
      id: "evenings",
      eyebrow: "After sunset",
      heading: "Evenings around the bonfire",
      lines: ["A bonfire evening with your group", "A covered gazebo with outdoor seating", "Dinner arranged on request, charged separately"],
      cta: "💬 Plan My Stay",
      photo: { src: `${azure}IMG_8910.webp`, alt: "Azure Bliss lawn and lit gazebo at dusk, with a garden swing" },
    },
    {
      type: "steps",
      heading: "How booking works",
      steps: [
        "Share your dates and group size",
        "Get the exact price and real photos on WhatsApp",
        "Pay the advance (50%, or 100% on peak dates) and your villa is confirmed",
      ],
    },
    {
      type: "explore",
      heading: "Explore Igatpuri",
      mapPins: [{ name: villa.name, area: "Igatpuri · ask us for the exact pin", href: villa.mapUrl }],
      // Source: Google Maps driving routes to Igatpuri railway station, 2026-12-19, about 11 AM:
      // Mumbai 2 h 52 (148 km), Thane 2 h 5 (112 km), Nashik 1 h 8 (45 km), Pune 4 h 39 (241 km).
      driveTimes: ["Mumbai ~3 hrs (148 km)", "Thane ~2 hrs (112 km)", "Nashik ~1 hr 10 min (45 km)", "Pune ~4.5 hrs (241 km)"],
      driveNote: "Approximate times to Igatpuri town, not to the villa gate. They change with traffic.",
      // Source: Google Maps, 2026-12-19, driving from Igatpuri railway station:
      // Dhamma Giri 1.5 km, Bhavali Dam 12 km (26 min), Tringalwadi Fort 10 km (31 min), Upper Vaitarna Dam 26 km (43 min).
      nearby: [
        "Dhamma Giri Vipassana centre · in town",
        "Bhavali Dam · ~25 min from town",
        "Tringalwadi Fort · ~30 min from town",
        "Upper Vaitarna Dam · ~45 min from town",
      ],
    },
    {
      type: "rules",
      heading: "Good to know",
      rows: [
        { rule: "Check-in / check-out", detail: "2 PM / 11 AM" },
        { rule: "Guests", detail: "Up to 15. The price covers 10; each extra guest is ₹1,200 per night" },
        { rule: "Music", detail: "Keep it low after 10 PM" },
        { rule: "Smoking", detail: "Not allowed indoors" },
        { rule: "Pets", detail: "Ask our team before booking" },
        { rule: "Day visitors", detail: "Only with our approval before you arrive" },
        { rule: "Cancellation", detail: "Terms are shared by our team before you pay" },
      ],
    },
    {
      type: "faq",
      heading: "FAQs",
      items: [
        { q: "Is the pool private?", a: "Yes. The swimming pool is reserved for your group during your stay." },
        { q: "How many people can stay, and what does it cost?", a: "Up to 15 guests, in 3 bedrooms with 3 bathrooms. Prices start at ₹12,000 a night for up to 10 guests. Each extra guest is ₹1,200 per night." },
        { q: "Is food available?", a: "Yes, on request. Meals and chef services are arranged separately, including vegetarian and Jain options. Tell us your group size and we will confirm the menu and charges." },
        // Train times: Google Maps transit, 2026-12-19 (CSMT 2 h 25–2 h 42, Nashik Road 56 min–1 h 14).
        { q: "How do we get there?", a: "By road, Igatpuri is about 3 hrs from Mumbai and a little over 1 hr from Nashik. By train, Igatpuri station is about 2.5 hrs from Mumbai CSMT and about 1 hr from Nashik Road. Ask us for the exact villa location before you travel." },
        { q: "Are pets allowed?", a: "Please ask our team before booking, and we will confirm the pet policy for your stay." },
        { q: "Is the price inclusive of taxes?", a: "Prices shown are starting rates before taxes. Taxes are added in your quote, so the price we send on WhatsApp is the final amount." },
      ],
    },
    { type: "finalCta", heading: "Planning a weekend in Igatpuri? Check your dates first" },
  ],
  whatsappTemplate: ({ dates, guests, villa: name }) =>
    `Hi, I'm looking for a villa in Igatpuri${dates ? ` for ${dates}` : ""}${guests ? `, ${guests} guests` : ""}. Interested in ${name || villa.name}. Please share prices.`,
};
