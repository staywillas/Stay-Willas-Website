import { canopyCrestPhotos } from "@/data/canopy-crest-images";
import { nieevantPhotos } from "@/data/nieevant-images";
import type { LpVilla } from "./types";

export const LP_CONTACT = {
  phoneDisplay: "+91 96190 42310",
  phoneHref: "tel:+919619042310",
  whatsappNumber: "919619042310",
  email: "staywillas@gmail.com",
  address: "Kim Cottage, 14, PR Kadam Marg, Maneklal, Ghatkopar West, Mumbai, Maharashtra 400084",
  replyPromise: "Reply in 10 mins · No payment needed",
};

const willow = "/assets/villas/willow-peak/";
const azure = "/assets/villas/azure-bliss/";
const grandX = "/assets/villas/grand-x/";
/** Photos used only on the /lp pages, resized from the client's originals. */
const lp = "/assets/lp/";

export const LP_VILLAS = {
  angleHouse: {
    // Same pin as src/data/property-editorial.ts.
    mapUrl: "https://www.google.com/maps/place/StayWillas+The+Angle+House+%7C+With+Jacuzzi+%7C+Lonavala/@18.7687773,73.5659749,17z/data=!3m1!4b1!4m9!3m8!1s0x3bc2ad6536845e45:0x4a41e2fba2fc985c!5m2!4m1!1i2!8m2!3d18.7687773!4d73.5685498!16s%2Fg%2F11zb_x4877",
    id: "the-angle-house",
    slug: "the-angle-house",
    name: "The Angle House",
    summary: "3BHK private pool villa · Kamshet, Lonavala",
    sleeps: "Sleeps up to 12",
    priceFrom: "From ₹13,000/night",
    priceNote: "weekday",
    tags: ["Private pool", "Valley view", "BBQ", "Pet-friendly"],
    photos: [
      { src: `${lp}angle-house-pool-evening.webp`, alt: "The Angle House private pool and angular glass facade in the evening, Kamshet, Lonavala" },
      { src: `${lp}angle-house-pool-lawn.webp`, alt: "The Angle House pool beside the lawn" },
      { src: `${lp}angle-house-dining-pool.webp`, alt: "The Angle House dining area opening to the pool" },
      { src: `${lp}angle-house-living-room.webp`, alt: "The Angle House living room with a large sofa" },
      { src: `${lp}angle-house-bedroom.webp`, alt: "The Angle House bedroom with tall windows" },
      { src: `${lp}angle-house-deck-sunset.webp`, alt: "The Angle House wooden deck at sunset" },
    ],
    // Sources: live /villa/the-angle-house (base 8 guests, ₹1,000 extra), prisma/seed.ts (prices), property-editorial.ts (pool, pets).
    details: [
      "3 bedrooms, 3 bathrooms",
      "Private pool with waterfall",
      "Jacuzzi in the master suite",
      "Fenced, pet-friendly lawns",
      "Veg, non-veg & Jain meals on request",
      "₹1,000/guest above 8 guests",
    ],
  },
  willowPeak: {
    // Same pin as src/data/property-editorial.ts.
    mapUrl: "https://www.google.com/maps?q=P9P9+5XW+Willow+Peak+Resort,+Kurvande,+Maharashtra+410402&ftid=0x3be8070059702d61:0x4182db34c43d1717",
    id: "willow-peak",
    slug: "willow-peak",
    name: "Willow Peak Cottages",
    summary: "3 A-frame cottages, each with a private in-room Jacuzzi · Kurwande, 15 min from Lonavala",
    sleeps: "4 guests per cottage · 12 for all 3",
    priceFrom: "From ₹4,999/cottage",
    priceNote: "₹15,000 for all 3",
    tags: ["Couples", "Jacuzzi in room", "Mountain view"],
    photos: [
      { src: `${willow}wp-07.webp`, alt: "Willow Peak A-frame cottages in Kurwande, Lonavala" },
      { src: `${willow}wp-03.webp`, alt: "Private in-room Jacuzzi in a Willow Peak cottage" },
      { src: `${lp}willow-peak-bedroom.webp`, alt: "Willow Peak cottage bedroom under the sloping wooden ceiling" },
      { src: `${lp}willow-peak-sit-out.webp`, alt: "Private sit-out beside a Willow Peak cottage" },
      { src: `${willow}wp-02.webp`, alt: "Willow Peak cottages with open mountain views" },
    ],
    // Sources: prisma/seed.ts, faqs.ts, blogs.ts (15 min from central Lonavala).
    details: [
      "Book 1 cottage or all 3",
      "In-room private Jacuzzi",
      "AC bedroom & attached bath",
      "BBQ & garden sit-out",
      "Wi-Fi, TV & parking",
      "Weekend: ₹6,999/cottage",
    ],
  },
  grandX: {
    // Same pin as src/data/property-editorial.ts.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Gold+Valley+Sector+E+Tungarli+Lonavala+Maharashtra",
    id: "grand-x",
    slug: "grand-x",
    name: "Grand X",
    summary: "10BHK villa · Gold Valley, Tungarli, Lonavala",
    sleeps: "Sleeps up to 27",
    priceFrom: "From ₹45,000/night",
    tags: ["Big groups", "Covered pool", "Games room"],
    photos: [
      { src: `${grandX}grand-x-garden-gazebo.webp`, alt: "Grand X lawn and garden gazebo in Tungarli, Lonavala" },
      { src: `${grandX}grand-x-covered-swimming-pool.webp`, alt: "Grand X private covered swimming pool" },
      { src: `${grandX}Grand X Entertainment Room.webp`, alt: "Grand X entertainment room with table tennis" },
      { src: `${grandX}grand-x-dining-area.webp`, alt: "Grand X dining table set for a large group" },
      { src: `${grandX}grand-x-bedroom-balcony-view.webp`, alt: "Grand X bedroom with a balcony" },
    ],
    // Source: src/data/property-editorial.ts (Grand X section). No loud parties or pets per its house rules.
    details: [
      "10 bedrooms, all en-suite",
      "Private covered pool, 5 ft deep",
      "Pool table, poker room, TT, foosball",
      "Gym & steam area",
      "3,000 sq ft garden with gazebo",
      "₹1,200/guest extra · no loud parties or pets",
    ],
  },
  canopyCrest: {
    // Same pin as src/data/property-editorial.ts.
    mapUrl: "https://www.google.com/maps/place/StayWillas+Canopy+Crest+Khopoli+%7C+Premium+Villa+with+Swimming+Pool/@18.7101381,73.3318344,17z/data=!3m1!4b1!4m6!3m5!1s0x3be80541e66fe4dd:0xf311fa62a65e318f!8m2!3d18.7101381!4d73.3344093!16s%2Fg%2F11zcgpz6w2",
    id: "canopy-crest",
    slug: "canopy-crest",
    name: "Canopy Crest",
    summary: "4BHK private pool villa · Chavani, Khopoli",
    sleeps: "Sleeps up to 16",
    priceFrom: "From ₹15,000/night",
    priceNote: "up to 12 guests",
    tags: ["Big groups", "Private pool", "Lawn"],
    // poolDay is one of the hero photos on the Karjat page, so the card uses the side aerial instead.
    photos: [canopyCrestPhotos.hero, canopyCrestPhotos.poolAerial, canopyCrestPhotos.livingDining, canopyCrestPhotos.bedroom, canopyCrestPhotos.gazebo].map(({ src, alt }) => ({ src, alt })),
    // Sources: live /villa/canopy-crest (4 bed / 5 bath, base 12 + ₹1,200, amenities), live /faq (22x12 ft pool).
    details: [
      "4 bedrooms, 5 bathrooms",
      "22 × 12 ft private pool",
      "Lawn & poolside gazebo",
      "Senior & wheelchair friendly",
      "Music system, indoor & outdoor games",
      "₹1,200/guest above 12 guests",
    ],
  },
  blueHorizon: {
    // Tattva Life Society, Karjat: same search as the website. The exact gate pin is unconfirmed.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Tattva+Life+Society%2C+Karjat%2C+Maharashtra",
    id: "blue-horizon",
    slug: "blue-horizon",
    name: "Blue Horizon",
    summary: "4BHK private pool villa · Tattva Life Society, Karjat",
    sleeps: "Sleeps up to 12",
    priceFrom: "From ₹13,000/night",
    priceNote: "up to 12 guests",
    tags: ["In Karjat", "Private pool", "Mountain views", "Gazebo"],
    photos: [
      { src: `${lp}blue-horizon-villa-pool-wide.webp`, alt: "Blue Horizon villa with its private pool, lawn and gazebo, Karjat" },
      { src: `${lp}blue-horizon-terrace.webp`, alt: "Blue Horizon terrace with a swing seat and open countryside views" },
      { src: `${lp}blue-horizon-living-room.webp`, alt: "Blue Horizon living room with red armchairs, an indoor swing and tall windows" },
      { src: `${lp}blue-horizon-bedroom.webp`, alt: "Blue Horizon bedroom with a wide window over the countryside" },
      { src: `${lp}blue-horizon-garden-pool.webp`, alt: "Blue Horizon lawn with stepping stones to the pool" },
    ],
    // Source: live /villa/blue-horizon (4 bed / 3 bath, base 12, amenities).
    details: [
      "4 bedrooms, 3 bathrooms",
      "Private swimming pool",
      "Garden gazebo & terrace",
      "Guest kitchen & service kitchen",
      "Living hall & upstairs lounge",
      "No extra charge up to 12 guests",
    ],
  },
  slatewood: {
    // The client's brochure says Khopoli; the exact address is shared by the team, so this opens the town.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Khopoli%2C+Maharashtra",
    id: "slatewood",
    slug: "slatewood",
    name: "Slatewood",
    summary: "3BHK infinity pool villa on a 1.5-acre estate · Khopoli",
    sleeps: "Sleeps up to 12",
    priceFrom: "From ₹13,000/night",
    priceNote: "up to 6 guests",
    tags: ["Infinity pool", "1.5-acre estate", "Lawn & gazebo"],
    photos: [
      { src: `${lp}slatewood-pool-evening.webp`, alt: "Slatewood infinity pool with a black-and-white deck and gazebo at dusk, Khopoli" },
      { src: `${lp}slatewood-aerial-sunset.webp`, alt: "Slatewood villa, pool and gazebo from above at sunset, with hills behind" },
      { src: `${lp}slatewood-living-hall.webp`, alt: "Slatewood living hall with sofas, a wall-mounted TV and a dining table" },
      { src: `${lp}slatewood-bedroom.webp`, alt: "Slatewood bedroom with an orange headboard and a glass door" },
      { src: `${lp}slatewood-gazebo.webp`, alt: "Covered gazebo with sofas beside the Slatewood pool" },
      { src: `${lp}slatewood-dining.webp`, alt: "Slatewood dining table beside glass doors to the garden" },
    ],
    // Source: live /villas/slatewood (pool, turf, parking, base 6 + ₹1,200).
    details: [
      "3 AC bedrooms, all with attached bathrooms",
      "14 × 22 ft infinity pool, 4.5 ft deep",
      "Garden, lawn & gazebo",
      "6 × 35 ft turf",
      "Kitchenette · parking for 3–4 cars",
      "₹1,200/guest above 6 guests",
    ],
  },
  // The client spells it "Nivaant"; the website's files and villa slug still say "nieevant".
  nivaant: {
    // Same pin as src/data/property-editorial.ts.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Plot%20No.%208%2C%20Nalavade%20Farms%2C%20Hatond%20Village%2C%20Khopoli%2C%20Maharashtra%2C%20India%2C%20410205",
    id: "nivaant",
    slug: "nieevant-by-stay-willas",
    name: "Nivaant",
    summary: "3BHK private pool villa · Hatond, Khopoli",
    sleeps: "Sleeps up to 15",
    priceFrom: "From ₹19,999/night",
    priceNote: "plus taxes",
    // "Celebrations": live listing allows events with advance approval (details line below says so).
    tags: ["Celebrations", "Private pool", "Valley view"],
    photos: [
      { src: `${lp}nieevant-pool.webp`, alt: "Nivaant private pool overlooking the Khopoli valley" },
      { src: `${lp}nieevant-balcony.webp`, alt: "Nivaant balcony seating with a view over the valley" },
      { src: nieevantPhotos.livingRoom.src, alt: "Nivaant living room with a television, sofa and wide window" },
      { src: nieevantPhotos.bedroomOne.src, alt: "Nivaant bedroom with a double bed beside a large hillside window" },
      { src: nieevantPhotos.hero.src, alt: "Drone view of Nivaant on its Khopoli hillside" },
    ],
    // Source: live /villa/nieevant-by-stay-willas.
    details: [
      "3 bedrooms, 3 bathrooms",
      "Private pool",
      "Hilltop valley views, balcony & terrace",
      "Events & day visits with advance approval",
      "BBQ on request (chargeable) · no guest kitchen",
      "No extra charge up to 15 guests",
    ],
  },
  azureBliss: {
    // Igatpuri town. Searching for "Azure Bliss" (the website's link) shows other companies' villas with similar names.
    // Replace with the exact pin once the client sends it.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Igatpuri%2C+Maharashtra",
    id: "azure-bliss",
    slug: "azure-bliss",
    name: "Azure Bliss",
    summary: "3BHK private pool villa with a lawn and gazebo · Igatpuri",
    sleeps: "Sleeps up to 15",
    priceFrom: "From ₹12,000/night",
    priceNote: "up to 10 guests",
    tags: ["Private pool", "Mountain views", "Lawn & gazebo", "Bonfire"],
    // Kept apart from the hero and promo photos (villas-in-igatpuri.ts) so no photo shows twice.
    // The first four fill the photo grid on PC; the second is the tall tile, so keep a portrait photo there.
    photos: [
      { src: `${azure}IMG_8912.webp`, alt: "Azure Bliss lawn, lit gazebo and villa with its pool at dusk, Igatpuri" },
      { src: `${azure}IMG_8909.webp`, alt: "Azure Bliss private pool lit up in the evening, Igatpuri" },
      { src: `${azure}IMG_8907.webp`, alt: "Azure Bliss living room with a long green sofa and a wall-mounted TV" },
      { src: `${azure}IMG_8893.webp`, alt: "Azure Bliss bedroom with a dark panelled headboard and a garden window" },
      { src: `${azure}IMG_8888.webp`, alt: "Covered gazebo with outdoor seating on the Azure Bliss lawn" },
      { src: `${azure}IMG_8874.webp`, alt: "Azure Bliss bedroom with a pink headboard and an arched mirror" },
    ],
    // Source: live /villa/azure-bliss (3 bed / 3 bath, amenities, base 10 + ₹1,200).
    details: [
      "3 bedrooms, 3 bathrooms",
      "Private pool with loungers",
      "Spacious lawn & gazebo",
      "Bonfire",
      "Geysers in all bathrooms",
      "₹1,200/guest above 10 guests",
    ],
  },
} satisfies Record<string, LpVilla>;
