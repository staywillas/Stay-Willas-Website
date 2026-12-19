import { LP_VILLAS } from "./shared";
import type { LpPageConfig } from "./types";

const villas = [LP_VILLAS.angleHouse, LP_VILLAS.willowPeak, LP_VILLAS.grandX];

export const villasInLonavala: LpPageConfig = {
  slug: "villas-in-lonavala",
  path: "/lp/villas-in-lonavala",
  meta: {
    title: "Private Pool & Jacuzzi Villas in Lonavala | Stay Willas",
    description:
      "Private pool and Jacuzzi villas in Lonavala for couples, families and big groups. From ₹4,999/night. Get the exact price for your dates on WhatsApp.",
  },
  leadLabel: "Lonavala",
  // Weighted average, 2026-12-19: Angle House 3.8 (33 reviews) + Willow Peak 4.8 (36) = 4.3 (69). Grand X has no Google listing.
  // Shown in the trust chip and the reviews heading below: update both.
  hero: {
    h1: "Private Pool & Jacuzzi Villas in Lonavala",
    subheading:
      "For couples, families and big groups · From ₹4,999/night · 2 hrs from Mumbai, 1.5 hrs from Pune",
    // Grand X first, then The Angle House and Willow Peak.
    photos: [villas[2].photos[0], villas[0].photos[0], villas[1].photos[0]],
    trustChips: ["⭐ 4.3 on Google", "Verified homes", "Book direct, 0% platform fee", "Caretaker on site"],
  },
  form: {
    guestOptions: ["2", "3–6", "7–12", "13–20", "20+"],
    button: "Get Price & Availability",
  },
  villas,
  sections: [
    { type: "hero" },
    {
      type: "selector",
      heading: "Find your Lonavala stay in one tap",
      cards: [
        { icon: "💑", label: "Just the two of us", result: "Willow Peak cottage: private Jacuzzi, from ₹4,999", target: "willow-peak" },
        { icon: "👨‍👩‍👧", label: "Family or friends, up to 12", result: "The Angle House: private pool, from ₹13,000", target: "the-angle-house" },
        { icon: "🏡", label: "Group of 8–12 who want privacy", result: "Willow Peak, all 3 cottages: ₹15,000", target: "willow-peak" },
        { icon: "🎉", label: "Big group, 20+", result: "Grand X: from ₹45,000", target: "grand-x" },
      ],
    },
    {
      type: "villas",
      heading: "Our Lonavala Villas",
      note: "Weekend and holiday prices vary. Get the exact price for your dates on WhatsApp.",
    },
    {
      type: "offer",
      title: "Weekday Escape: up to 26% off Mon–Thu stays at The Angle House",
      // Source: src/lib/calendar-holidays.ts + area-editorial-page.tsx (code Stayw26).
      lines: ["Also on Willow Peak when you book all 3 cottages. Not valid on single or two-cottage bookings, long weekends or holiday dates."],
      cta: "💬 Ask for Today's Price",
    },
    {
      type: "features",
      id: "why-us",
      heading: "Why stay with us in Lonavala",
      items: [
        { icon: "🏞️", text: "Valley and mountain views from every villa" },
        { icon: "🛁", text: "Private pool or in-room Jacuzzi. Nothing is shared." },
        { icon: "🍲", text: "Home-cooked meals: veg, non-veg and Jain" },
        { icon: "🔥", text: "Bonfire and BBQ on request" },
        { icon: "👨‍🍳", text: "A caretaker on site for the whole stay" },
        { icon: "⚡", text: "Power backup, Wi-Fi, AC rooms, parking" },
      ],
    },
    {
      type: "reviews",
      heading: "What our guests say",
      // Source: Angle House and Willow Peak Google Business Profiles, owner screenshots, 2026-12-19 (all six are 5-star).
      // Guests' own wording; "…" marks a cut.
      reviews: [
        { name: "Ashwini", villa: "The Angle House", headline: "Perfect for a relaxing trip", text: "The villa was beautiful, spacious, and well-maintained, making it perfect for a relaxing trip with family or friends. The pool and jacuzzi were definitely the highlights of the stay…" },
        { name: "Kunal", villa: "Willow Peak", text: "Such a nice place for couples and great ambience, cleaning and service is also best 😊" },
        { name: "Shloka", villa: "Willow Peak", text: "The Cottage is good and in between lush greenery. it’s a calm place to relax on your day offs. Highly recommend." },
        { name: "Manasi", villa: "The Angle House", segment: "Family", headline: "The booking process was hassle free", text: "Loved the experience here! … The booking process was hassle free. The caretaker was also helpful. The food was amazing, will highly recommend to my friends & family." },
        { name: "Ali", villa: "The Angle House", segment: "Family", text: "Villa location are just amazing, room are clean and spacious … Evening view is just amazing from the villa." },
        { name: "Anjali", villa: "Willow Peak", text: "Amazing property! Had a jacuzzi and an exceptional service. … The property was amazing and loved the homestay. Definitely recommend to visit." },
      ],
    },
    {
      type: "promo",
      id: "couples-special",
      heading: "Planning an anniversary or a surprise?",
      lines: ["Room decor, cake, candlelight dinner by the Jacuzzi."],
      cta: "💬 Plan My Surprise",
      photo: { src: "/assets/lp/willow-peak-jacuzzi-petals.webp", alt: "Willow Peak in-room Jacuzzi with rose petals" },
    },
    {
      type: "steps",
      heading: "How booking works",
      steps: [
        "Share your dates and group size",
        "Get the exact price and real photos on WhatsApp",
        "Pay the advance and your villa is confirmed",
      ],
    },
    {
      type: "explore",
      heading: "Explore Lonavala",
      mapPins: [LP_VILLAS.angleHouse, LP_VILLAS.willowPeak, LP_VILLAS.grandX].map((v, i) => ({
        name: v.name,
        area: ["Kamshet", "Kurwande", "Tungarli"][i],
        href: v.mapUrl,
      })),
      // Source: src/data/blogs.ts (Lonavala ~82 km from Mumbai, ~65 km from Pune). Station times are in the station section.
      driveTimes: ["Mumbai ~2 hrs (82 km)", "Pune ~1.5 hrs (65 km)", "Lonavala station 12–35 min by road"],
      nearby: ["Tiger Point · 20 min from Willow Peak", "Lohagad Fort · ~30 min from Lonavala", "Bhushi Dam", "Karla Caves", "Pawna Lake"],
    },
    {
      type: "rules",
      heading: "Good to know",
      rows: [
        { rule: "Check-in / check-out", detail: "2 PM / 11 AM" },
        { rule: "Music", detail: "Outdoor speakers off by 10 PM; indoor music can continue" },
        { rule: "Pets", detail: "Welcome at The Angle House (fenced lawn). Not allowed at Grand X. Willow Peak: ask our team before booking" },
        { rule: "Security deposit", detail: "₹5,000–₹10,000, refundable at check-out" },
        { rule: "Day visitors", detail: "Only with our approval before you arrive" },
        { rule: "Extra guest", detail: "Angle House ₹1,000 above 8 · Grand X ₹1,200 · Willow cottage ₹800 above 2" },
        { rule: "Cancellation", detail: "Terms are shared by our team before you pay" },
      ],
    },
    {
      type: "faq",
      heading: "FAQs",
      items: [
        { q: "Which villa has a private pool and which has a Jacuzzi?", a: "The Angle House has a private pool with a waterfall, plus a Jacuzzi in the master suite. Grand X has a private covered pool, 5 ft deep. Each Willow Peak cottage has its own in-room Jacuzzi. Nothing is shared with other guests." },
        { q: "Is Willow Peak good for couples? Can we book just one cottage?", a: "Yes. Each cottage is a private A-frame with its own in-room Jacuzzi, from ₹4,999 on weekdays and ₹6,999 on weekends. It sleeps 2, up to 4. You can book one, two or all three (₹15,000 for all 3)." },
        { q: "Can a group of 25 stay together?", a: "Yes. Grand X has 10 en-suite bedrooms for up to 27 guests, from ₹45,000/night. It suits big family groups; loud parties and events are not allowed there." },
        { q: "Are meals available, and what do they cost per person?", a: "Yes. Our cooks prepare veg, non-veg, mixed and Jain meal packages (breakfast, lunch, hi-tea and dinner). The per-person price depends on the menu and group size, and we include it in your quote." },
        { q: "Are pets allowed?", a: "Yes at The Angle House, which has fenced lawns. Please tell us when you book and bring your pet's bedding; pets stay out of the pool. Pets are not allowed at Grand X. For Willow Peak, please ask our team before booking." },
        { q: "Is the price inclusive of taxes?", a: "Prices shown are starting rates before taxes. Taxes are added in your quote, so the price we send on WhatsApp is the final amount." },
        { q: "Is Lonavala safe to visit in the monsoon?", a: "Yes, with normal care. Roads stay open and every villa has power backup for lights, fans and Wi-Fi. In heavy rain, allow extra travel time and avoid waterfalls and exposed viewpoints." },
      ],
    },
    { type: "finalCta", heading: "Lonavala weekends book out 2–3 weeks ahead" },
  ],
  whatsappTemplate: ({ dates, guests, villa }) =>
    `Hi, I'm looking for a villa in Lonavala${dates ? ` for ${dates}` : ""}${guests ? `, ${guests} guests` : ""}. Interested in ${villa || "your Lonavala villas"}. Please share prices.`,
};
