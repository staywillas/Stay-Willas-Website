import { canopyCrestPhotos } from "@/data/canopy-crest-images";
import { nieevantPhotos } from "@/data/nieevant-images";
import { LP_VILLAS } from "./shared";
import type { LpPageConfig } from "./types";

const villas = [LP_VILLAS.canopyCrest, LP_VILLAS.nieevant];

export const villasNearKarjat: LpPageConfig = {
  slug: "villas-near-karjat",
  path: "/lp/villas-near-karjat",
  meta: {
    title: "Private Pool Villas near Karjat | Closest Weekend Escape from Mumbai | Stay Willas",
    description:
      "Private pool villas in Khopoli, near Karjat. For groups up to 16: pool parties, birthdays and family weekends. From ₹15,000/night.",
  },
  leadLabel: "Near Karjat",
  // Canopy Crest only, 2026-12-19 (4.6 from 15 reviews). Nieevant has no Google listing.
  // Shown in the trust chip and the reviews heading below: update both.
  hero: {
    h1: "Private Pool Villas near Karjat, Your Closest Weekend Escape from Mumbai",
    subheading:
      "In Khopoli, ~2 hrs from Mumbai · For groups up to 16 · Pool parties, birthdays & family getaways · From ₹15,000/night",
    // Kept apart from the card photos (shared.ts) and the promo photo so no photo shows twice.
    // The sunset photo is cropped above the logo in its corner, which the hero would cut in half.
    photos: [
      { src: canopyCrestPhotos.poolDay.src, alt: canopyCrestPhotos.poolDay.alt },
      { src: "/assets/lp/nieevant-sunset.webp", alt: nieevantPhotos.sunset.alt },
      { src: canopyCrestPhotos.valley.src, alt: canopyCrestPhotos.valley.alt },
    ],
    trustChips: ["⭐ Canopy Crest 4.6 on Google", "~2 hrs from Mumbai", "Book direct, 0% platform fee", "Caretaker on site"],
  },
  form: {
    guestOptions: ["up to 8", "9–12", "13–16", "16+"],
    occasions: ["Birthday", "Friends' trip", "Family", "Office team"],
    button: "Get Price & Availability",
  },
  villas,
  sections: [
    { type: "hero" },
    {
      type: "selector",
      heading: "What are you planning?",
      cards: [
        { icon: "🎂", label: "Birthday or pool party", result: "Nieevant: hilltop pool villa, events allowed with our approval", target: "nieevant" },
        { icon: "👨‍👩‍👧", label: "Family weekend", result: "Canopy Crest: big lawn, senior and wheelchair friendly", target: "canopy-crest" },
        { icon: "🍻", label: "Friends' getaway, 12–16", result: "Canopy Crest: sleeps up to 16, from ₹15,000", target: "canopy-crest" },
        { icon: "💼", label: "Office offsite", result: "Group stays: one villa or both together", target: "group-stays" },
      ],
    },
    {
      type: "villas",
      heading: "Our Villas near Karjat",
      note: "Weekend and holiday prices vary. Get the exact price for your dates on WhatsApp.",
    },
    {
      type: "offer",
      title: "Midweek Pool Party Deal: up to 26% off Mon–Thu",
      // Source: live staywillas.com — both Khopoli villas qualify for the Mon–Thu offer (code Stayw26).
      lines: ["On Canopy Crest and Nieevant. Not valid on long weekends or holiday dates."],
      cta: "💬 Ask for Today's Price",
    },
    {
      type: "features",
      id: "party-addons",
      heading: "We set it up, you just show up",
      items: [
        // Sources: live staywillas.com footer ("bespoke party styling", "party decor"), /faq (BBQ on request,
        // veg/non-veg/Jain meal packages), /villa/canopy-crest (music system; cake arranged in a guest review),
        // /villa/nieevant-by-stay-willas (BBQ chargeable; meals not confirmed in its listing).
        { icon: "🎈", text: "Birthday decor & party styling" },
        { icon: "🎂", text: "Cake arranged on request" },
        { icon: "🎶", text: "Music system at Canopy Crest (outdoor speakers off by 10 PM)" },
        { icon: "🍖", text: "BBQ by the pool or lawn" },
        { icon: "🍲", text: "Meals on request: veg, non-veg and Jain" },
      ],
      cta: "💬 Get Party Quote",
    },
    {
      type: "features",
      id: "why-karjat",
      heading: "Why stay with us near Karjat",
      // Sources: live /faq (Canopy Crest bypasses the Khandala ghat), /areas/khopoli (15 min from Imagicaa),
      // live villa pages (hillside settings, guest counts), live blog things-to-do-near-adlabs-imagica-khopoli (Zenith).
      items: [
        { icon: "🚗", text: "About 2 hrs from Mumbai, with no Khandala ghat climb" },
        { icon: "🌿", text: "Green, quiet hillside settings, 15 min from Imagicaa" },
        { icon: "🌧️", text: "Zenith Waterfall and green hills in the monsoon" },
        { icon: "👥", text: "Room for 16 at Canopy Crest and 15 at Nieevant" },
      ],
    },
    {
      type: "reviews",
      heading: "What our guests say",
      // Source: Canopy Crest Google Business Profile, owner screenshots, 2026-12-19 (all six are 5-star).
      // Guests' own wording; "…" marks a cut.
      reviews: [
        { name: "Nir", villa: "Canopy Crest", headline: "What we loved the most was the food!", text: "We had an amazing stay at Canopy Crest Villa! … But what we loved the most was the food! All 4 meals were absolutely delicious, full of flavour, and just perfect." },
        { name: "Shaavez", villa: "Canopy Crest", segment: "Birthday", text: "We stayed at Canopy Crest … to celebrate my friend’s birthday, and the villa and our overall stay were amazing and hassle-free. … the swimming pool was amazing and clean…" },
        { name: "Subhash", villa: "Canopy Crest", text: "Very good villa I think everyone atleast visit one time." },
        { name: "Tejaswi", villa: "Canopy Crest", headline: "Stunning panoramic views", text: "The spacious lawn, gazebo, and terrace offer stunning panoramic views of the Sahyadri mountains from every side. The food was delicious and tasted just like home-cooked meals." },
        { name: "Nilam", villa: "Canopy Crest", text: "We had such a wonderful stay at the villa! ❤️ The place was beautiful, clean, comfortable, and had such a peaceful and welcoming atmosphere." },
        { name: "Manasi", villa: "Canopy Crest", text: "The property is ultimate LUXURY! … The cleanliness & every aspect is top-notch. Lovely host, highly recommended." },
      ],
    },
    {
      type: "promo",
      id: "group-stays",
      heading: "Bringing 20+ people?",
      // Sources: live villa pages (16 + 15 guests; Nieevant day visits with advance booking), /faq (meal packages).
      lines: ["Book Canopy Crest and Nieevant together, up to 31 guests", "Meals for the whole group on request", "Overnight stays, or day visits booked in advance"],
      cta: "💬 Get Group Quote",
      photo: { src: canopyCrestPhotos.lawnEvening.src, alt: canopyCrestPhotos.lawnEvening.alt },
    },
    {
      type: "steps",
      heading: "How booking works",
      steps: [
        "Share your dates, group size and occasion",
        "Get the exact price, photos and party add-on options on WhatsApp",
        "Pay the advance and your villa is confirmed",
      ],
    },
    {
      type: "explore",
      heading: "Explore near Karjat",
      mapPins: [
        { name: LP_VILLAS.canopyCrest.name, area: "Chavani, Khopoli", href: LP_VILLAS.canopyCrest.mapUrl },
        { name: LP_VILLAS.nieevant.name, area: "Hatond, Khopoli", href: LP_VILLAS.nieevant.mapUrl },
      ],
      // Source: Google Maps driving routes, 2026-12-18 (to Canopy Crest).
      driveTimes: ["Mumbai ~2 hrs (88 km)", "Navi Mumbai ~1.5 hrs (68 km)", "Pune ~2 hrs (99 km)", "Khopoli station ~50 min", "Karjat station ~70 min"],
      // Source: live /areas/khopoli (Imagicaa 15 min) and blog things-to-do-near-adlabs-imagica-khopoli (the rest).
      nearby: ["Imagicaa · ~15 min from Canopy Crest", "Zenith Waterfall · monsoon trek", "Duke's Nose, Khandala", "Karla & Bhaja Caves"],
    },
    {
      type: "rules",
      heading: "Good to know",
      rows: [
        { rule: "Check-in / check-out", detail: "2 PM / 11 AM (Nieevant check-in 1 PM)" },
        { rule: "Music & loudspeakers", detail: "Outdoor speakers off by 10 PM; indoor music can continue" },
        { rule: "Outside guests / day visitors", detail: "Only with our approval before you arrive" },
        // Source: live /villa/nieevant-by-stay-willas (pets allowed per listing); /villa/canopy-crest says confirm with the team.
        { rule: "Pets", detail: "Allowed at Nieevant (tell us before you arrive). Canopy Crest: ask our team before booking" },
        // Source: live home and /areas/khopoli ("zero-corkage BYOB").
        { rule: "Alcohol", detail: "Bring your own, zero corkage" },
        { rule: "Security deposit", detail: "₹5,000–₹10,000, refundable at check-out" },
        { rule: "Extra guest", detail: "Canopy Crest ₹1,200 above 12 · Nieevant no extra charge up to 15" },
        { rule: "Cancellation", detail: "Terms are shared by our team before you pay" },
      ],
    },
    {
      type: "faq",
      heading: "FAQs",
      items: [
        { q: "Where exactly are the villas, and how far are they from Karjat?", a: "Both villas are in Khopoli. By road they are about 50 min from Khopoli station, about 70 min from Karjat station, and about 2 hrs from Mumbai." },
        { q: "Can we play music, and until what time?", a: "Yes. Keep outdoor speakers off after 10 PM; indoor music can continue." },
        { q: "Can we celebrate a birthday? What decor do you offer?", a: "Yes. We arrange birthday decor, a cake and BBQ on request. At Nieevant, events need our approval in advance and may have extra charges. Tell us your plan and we will include the decor in your quote." },
        { q: "Can 20+ people stay, or do we need two villas?", a: "Canopy Crest sleeps 16 and Nieevant 15. For 20+ guests, book both together." },
        { q: "Is food available for large groups?", a: "Yes, on request. Our cooks prepare veg, non-veg and Jain meal packages (breakfast, lunch, hi-tea and dinner). For Nieevant, ask us what can be arranged. The per-person price depends on the menu and group size, and we include it in your quote." },
        { q: "Are day visitors allowed?", a: "Yes, with our approval before you arrive. Tell us how many are coming when you book. Visitors who arrive unannounced are not allowed." },
        { q: "Is the price inclusive of taxes?", a: "Prices shown are starting rates before taxes. Taxes are added in your quote, so the price we send on WhatsApp is the final amount." },
      ],
    },
    { type: "finalCta", heading: "Planning a weekend near Karjat? Lock your dates before they're gone" },
  ],
  whatsappTemplate: ({ dates, guests, villa, occasion }) =>
    `Hi, I'm looking for a villa near Karjat${dates ? ` for ${dates}` : ""}${guests ? `, ${guests} guests` : ""}.${occasion ? ` Occasion: ${occasion}.` : ""} Interested in ${villa || "your Karjat villas"}. Please share prices.`,
};
