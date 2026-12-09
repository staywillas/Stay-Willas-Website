import type { Villa } from "@prisma/client";
import { canopyCrestPhotos } from "@/data/canopy-crest-images";
import { nieevantPhotos } from "@/data/nieevant-images";
import { azureBlissPhotos } from "@/data/azure-bliss-images";
import { NIEEVANT_SLUG } from "@/data/nieevant-villa";
import { SLATEWOOD_PREVIEW_ID } from "@/data/slatewood-villa";

export type PropertyPhoto = { src: string; alt: string };
export type PropertySpace = PropertyPhoto & { title: string; text: string };
export type Highlight = {
  icon: "pool" | "jacuzzi" | "garden" | "view" | "meals" | "pet" | "access";
  title: string;
  text: string;
};
type PropertyCopy = {
  eyebrow: string;
  summary: string;
  intro: string;
  detail: string;
  locationName: string;
  directions: string;
  mapUrl: string;
  mapEmbedUrl?: string;
  featured: PropertyPhoto[];
  spaces: PropertySpace[];
  highlights: Highlight[];
  checkInTime?: string;
  checkOutTime?: string;
  priceNote?: string;
  photoNote?: string;
  houseRulesNote?: string;
};

const angleBase = "/assets/villas/the-angle-house/";
const willowBase = "/assets/villas/willow-peak/graded-v1/";
const casaBase = "/assets/villas/terra-cotta-villa/";
const slatewoodBase = "/assets/villas/slatewood/";
const blueHorizonBase = "/assets/villas/blue-horizon/";
const grandXBase = "/assets/villas/grand-x/";
const blueHorizon: PropertyCopy = {
  eyebrow: "4 BHK PRIVATE POOL VILLA · KARJAT",
  summary:
    "A private poolside escape in the scenic hills of Karjat, designed for unhurried moments, beautiful views, and memorable getaways.",
  intro: `Blue Horizon by StayWillas is a beautiful 4 BHK private pool villa in Karjat, set within the peaceful surroundings of Tattva Life Society. With scenic mountain views and plenty of space to unwind, it’s a lovely place to spend quality time with family and friends.

Spend your afternoons relaxing by the private swimming pool, enjoy a quiet moment in the gazebo, or simply take in the greenery around you. The villa features comfortable bedrooms, spacious living areas and thoughtfully arranged indoor and outdoor spaces.

Whether it’s a family holiday or a weekend getaway, Blue Horizon makes every stay feel special.`,
  detail:
    "Wake up to the beauty of the surrounding hills, spend your afternoons relaxing by the private swimming pool and enjoy memorable evenings with your loved ones at the gazebo. Surrounded by greenery and the tranquillity of Karjat, Blue Horizon offers the perfect setting to disconnect from the city and reconnect with nature.",
  locationName: "Tattva Life Society",
  directions:
    "Blue Horizon is located within Tattva Life Society, Karjat. Confirm the exact arrival pin and directions with the Stay Willas team before travelling.",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Tattva+Life+Society+Karjat+Maharashtra",
  featured: [
    {
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-aerial-exterior-front-view.webp`,
      alt: "Aerial view of Blue Horizon villa surrounded by greenery",
    },
    {
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-with-pool-villa-exterior-and-private-pool.webp`,
      alt: "Blue Horizon villa exterior and private swimming pool",
    },
    {
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-with-pool-outdoor-gazebo-seating-area.webp`,
      alt: "Outdoor gazebo seating area at Blue Horizon",
    },
  ],
  spaces: [
    {
      title: "Your private pool",
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-top-view-private-pool.webp`,
      alt: "Top view of Blue Horizon's private swimming pool",
      text: "Spend relaxed afternoons beside your own private swimming pool.",
    },
    {
      title: "A gazebo to unwind",
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-with-pool-outdoor-gazebo-seating-area.webp`,
      alt: "Gazebo seating area overlooking the Karjat landscape",
      text: "An outdoor space for relaxed gatherings and time together.",
    },
    {
      title: "Comfortable bedrooms",
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-with-pool-bedroom-with-wooden-interiors.webp`,
      alt: "Blue Horizon bedroom with warm wooden interiors",
      text: "Four bedrooms arranged across the villa's accommodation floors.",
    },
    {
      title: "Spaces to gather",
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-living-room-with-seating.webp`,
      alt: "Living room with comfortable seating at Blue Horizon",
      text: "Enjoy the spacious living hall and an additional upstairs living area.",
    },
    {
      title: "A convenient kitchen",
      src: `${blueHorizonBase}blue-horizon-villa-in-karjat-with-private-pool-villa-kitchen-interior.webp`,
      alt: "Kitchen interior at Blue Horizon",
      text: "Two kitchens provide separate spaces for meal preparation and service.",
    },
  ],
  highlights: [
    {
      icon: "pool",
      title: "A private swimming pool",
      text: "Enjoy poolside time with your group.",
    },
    {
      icon: "view",
      title: "Mountain surroundings",
      text: "Take in the scenic countryside setting of Karjat.",
    },
    {
      icon: "garden",
      title: "Outdoor gazebo",
      text: "A dedicated space to relax and gather outdoors.",
    },
    {
      icon: "meals",
      title: "Two kitchens",
      text: "A guest kitchen and a separate service kitchen.",
    },
  ],
};
const grandX: PropertyCopy = {
  eyebrow: "10 BHK LUXURY VILLA · LONAVALA",
  summary:
    "A 10-bedroom luxury villa in Lonavala with a private swimming pool, landscaped garden and expansive spaces for family gatherings and group getaways.",
  intro: `Grand X is a 10 BHK luxury villa in Tungarli, Lonavala, designed for memorable group stays. With 10 bedrooms, each with an attached bathroom, the villa offers comfortable accommodation for families and larger groups.

The property features a private swimming pool beneath a covered canopy, a spacious landscaped garden, a gazebo and multiple indoor entertainment spaces. Guests can enjoy a game of snooker, table tennis, foosball or pool, or simply unwind in the villa's generous living and outdoor areas.

With a standard occupancy of 18 guests and maximum accommodation for up to 27 guests, Grand X brings together space, comfort and entertainment in one private setting.`,
  detail:
    "Spend your day by the covered swimming pool, enjoy the landscaped garden and gazebo, or make the most of the villa's dedicated entertainment spaces. From the poker room and pool table to the terrace games area, Grand X offers plenty of ways for your group to spend time together. The villa also features a gym, steam area and dining space overlooking lush greenery.",
  locationName: "Gold Valley, Tungarli",
  directions:
    "Grand X is located in Gold Valley Sector E, Tungarli, Lonavala. From Discover Resort Khandala, continue along the same lane for approximately 200 metres, turn left onto New Tungarli Road and proceed for around 2 km towards Gold Valley Sector E. Take a left and continue to the end of the road. The villa is the second-last property on the right.",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Gold+Valley+Sector+E+Tungarli+Lonavala+Maharashtra",
  featured: [
    {
      src: `${grandXBase}grand-x-khopoli-private-villa-garden.webp`,
      alt: "Grand X luxury villa and landscaped garden in Lonavala",
    },
    {
      src: `${grandXBase}grand-x-covered-swimming-pool.webp`,
      alt: "Covered private swimming pool at Grand X",
    },
    {
      src: `${grandXBase}grand-x-khopoli-villa-poolside-gazebo.webp`,
      alt: "Poolside gazebo at Grand X luxury villa",
    },
  ],
  spaces: [
    {
      title: "A covered private pool",
      src: `${grandXBase}grand-x-covered-swimming-pool.webp`,
      alt: "Private swimming pool beneath the covered canopy at Grand X",
      text: "Enjoy a private 300 sq ft swimming pool with a transparent canopy and a depth of 5 feet.",
    },
    {
      title: "Spacious bedrooms",
      src: `${grandXBase}grand-x-bedroom-interior.webp`,
      alt: "Bedroom interior at Grand X luxury villa",
      text: "Ten bedrooms, each with an attached bathroom, offer comfortable accommodation for your group.",
    },
    {
      title: "Comfortable bedroom spaces",
      src: `${grandXBase}grand-x-bedroom-balcony-view.webp`,
      alt: "Grand X bedroom with balcony and scenic views",
      text: "Select bedrooms feature balconies overlooking the surrounding hills and garden.",
    },
    {
      title: "Dining together",
      src: `${grandXBase}grand-x-dining-area.webp`,
      alt: "Dining area at Grand X with views of lush greenery",
      text: "A spacious dining area with a long wooden table, café-style counter and views of the greenery.",
    },
    {
      title: "A garden to unwind",
      src: `${grandXBase}grand-x-khopoli-private-villa-garden.webp`,
      alt: "Landscaped garden at Grand X luxury villa",
      text: "Explore approximately 3,000 sq ft of landscaped garden with a fountain, outdoor seating and space for activities.",
    },
    {
      title: "Poolside gazebo",
      src: `${grandXBase}grand-x-khopoli-villa-poolside-gazebo.webp`,
      alt: "Outdoor gazebo and seating beside the pool at Grand X",
      text: "A dedicated outdoor seating space for relaxed afternoons and time together.",
    },
    {
      title: "Thoughtful bathroom spaces",
      src: `${grandXBase}grand-x-villa-bathroom-vanity.webp`,
      alt: "Bathroom vanity at Grand X",
      text: "Each of the ten bedrooms has an attached bathroom.",
    },
  ],
  highlights: [
    {
      icon: "pool",
      title: "Private covered swimming pool",
      text: "A 300 sq ft pool with a transparent canopy and 5 ft depth.",
    },
    {
      icon: "garden",
      title: "Expansive landscaped garden",
      text: "Approximately 3,000 sq ft of greenery, gazebo seating and outdoor spaces.",
    },
    {
      icon: "view",
      title: "A 10-bedroom villa",
      text: "Ten bedrooms, each with an attached bathroom.",
    },
    {
      icon: "meals",
      title: "Meals available",
      text: "Breakfast, lunch, high tea and dinner options, with vegetarian and non-vegetarian meals.",
    },
  ],
  photoNote:
    "Photographs show selected bedrooms, bathrooms, dining and outdoor spaces at Grand X.",
  houseRulesNote:
    "Loud parties and events are not permitted. Smoking is allowed only in designated outdoor areas; indoor smoking and chewing tobacco are prohibited. Pets are not allowed. Daily cleaning is compulsory. Guests must follow the permitted occupancy limits, report any damage and secure doors and windows. Please confirm all house rules with the booking team before arrival.",
};
const angle: PropertyCopy = {
  eyebrow: "3 BEDROOM PRIVATE POOL VILLA · KAMSHET NEAR LONAVALA",
  summary:
    "A 3-bedroom private pool villa in Kamshet near Lonavala for up to 12 guests, with a waterfall pool and Jacuzzi in the master suite.",
  intro:
    "The Angle House is a private pool villa in Kamshet, near Lonavala. It has three bedrooms for up to 12 guests.",
  detail:
    "Gather beside the private waterfall pool, relax in the master-suite Jacuzzi, or spend time in the living lounge and garden. Check your dates for a full stay quote.",
  locationName: "Kamshet",
  directions:
    "Use the exact property pin to plan your drive via Kamshet and the Old Mumbai-Pune Highway.",
  mapUrl:
    "https://www.google.com/maps/place/StayWillas+The+Angle+House+%7C+With+Jacuzzi+%7C+Lonavala/@18.7687773,73.5659749,17z/data=!3m1!4b1!4m9!3m8!1s0x3bc2ad6536845e45:0x4a41e2fba2fc985c!5m2!4m1!1i2!8m2!3d18.7687773!4d73.5685498!16s%2Fg%2F11zb_x4877",
  featured: [
    {
      src: `${angleBase}gallery-11.webp`,
      alt: "The Angle House glass facade and balcony at dusk",
    },
    {
      src: `${angleBase}gallery-13.webp`,
      alt: "Private waterfall swimming pool beside The Angle House",
    },
    {
      src: `${angleBase}gallery-14.webp`,
      alt: "The Angle House living lounge with sofas and a staircase",
    },
  ],
  spaces: [
    {
      title: "Glass-fronted bedrooms",
      src: `${angleBase}gallery-9.webp`,
      alt: "Double bed and full-height glass doors in an Angle House bedroom",
      text: "Three bedrooms for restful nights and unhurried mornings.",
    },
    {
      title: "Room to gather",
      src: `${angleBase}gallery-14.webp`,
      alt: "Sofa seating and staircase in the villa's living lounge",
      text: "A generous living lounge for conversations that carry on.",
    },
    {
      title: "Your own poolside",
      src: `${angleBase}gallery-13.webp`,
      alt: "Private pool with a waterfall feature beside The Angle House",
      text: "A private waterfall pool, a garden and space to unwind.",
    },
    {
      title: "Quiet corners outdoors",
      src: `${angleBase}gallery-12.webp`,
      alt: "The Angle House courtyard and garden planting",
      text: "Step outside for fresh air, balcony time and garden views.",
    },
  ],
  highlights: [
    {
      icon: "pool",
      title: "Pool days, your way",
      text: "The pool is exclusive to your group.",
    },
    {
      icon: "jacuzzi",
      title: "A private soak",
      text: "A Jacuzzi in the master bedroom.",
    },
    {
      icon: "meals",
      title: "Meals made easy",
      text: "Ask about menus and chef services.",
    },
    {
      icon: "pet",
      title: "Bring your best friend",
      text: "Let us know if your pet is joining.",
    },
  ],
};

const willow: PropertyCopy = {
  eyebrow: "A-FRAME STAYS IN THE HILLS",
  summary:
    "Timber-lined cottages, private Jacuzzis and slower days in the Lonavala hills.",
  intro:
    "Three standalone A-frame cottages in Kurwande, with a private Jacuzzi in each and space to enjoy the hills together.",
  detail:
    "Book Breeze, Crest and Heaven together for up to 12 guests. Each cottage has an air-conditioned bedroom, an attached bathroom and its own sit-out; outdoor dining and garden spaces bring everyone together.",
  locationName: "Kurwande",
  directions:
    "Follow the Willow Peak property pin in Kurwande, near INS Shivaji Road in Lonavala.",
  mapUrl:
    "https://www.google.com/maps?q=P9P9+5XW+Willow+Peak+Resort,+Kurvande,+Maharashtra+410402&ftid=0x3be8070059702d61:0x4182db34c43d1717",
  featured: [
    {
      src: `${willowBase}chalets-night.webp`,
      alt: "Willow Peak's three illuminated A-frame cottages at night",
    },
    {
      src: `${willowBase}wp-03.webp`,
      alt: "A private Jacuzzi inside a Willow Peak cottage",
    },
    {
      src: `${willowBase}wp-05.webp`,
      alt: "Timber-lined A-frame bedroom at Willow Peak",
    },
  ],
  spaces: [
    {
      title: "Timber-lined bedrooms",
      src: `${willowBase}wp-04.webp`,
      alt: "Double bed beneath a sloping timber ceiling at Willow Peak",
      text: "A cosy bedroom beneath the cottage's sloping timber ceiling.",
    },
    {
      title: "A soak of your own",
      src: `${willowBase}wp-03.webp`,
      alt: "Willow Peak's in-room Jacuzzi beside a window",
      text: "A private in-room Jacuzzi for a slower end to the day.",
    },
    {
      title: "Step out, slow down",
      src: `${willowBase}wp-01.webp`,
      alt: "Outdoor seating beside a Willow Peak chalet's glass doors",
      text: "A covered sit-out beside the chalet's glass doors.",
    },
    {
      title: "Meals in the open air",
      src: `${willowBase}wp-08.webp`,
      alt: "Covered dining pavilion with tables and chairs at Willow Peak",
      text: "A covered dining area for meals and time together.",
    },
    {
      title: "The A-frame setting",
      src: `${willowBase}wp-07.webp`,
      alt: "A-frame chalet exteriors and decks at Willow Peak",
      text: "Three neighbouring cottages set against the Lonavala hills.",
    },
    {
      title: "An attached bathroom",
      src: `${willowBase}wp-10.webp`,
      alt: "Willow Peak cottage bathroom with a water heater",
      text: "An attached bathroom with shower facilities and hot water.",
    },
  ],
  highlights: [
    {
      icon: "jacuzzi",
      title: "A private soak",
      text: "An in-room Jacuzzi in every cottage.",
    },
    {
      icon: "view",
      title: "A little hill time",
      text: "Mountain views and your own sit-out.",
    },
    {
      icon: "garden",
      title: "Space outside",
      text: "Garden areas and outdoor dining.",
    },
    {
      icon: "meals",
      title: "Plan your meals",
      text: "Ask about menus and dining options.",
    },
  ],
};

const canopy: PropertyCopy = {
  eyebrow: "A PRIVATE GETAWAY IN KHOPOLI",
  summary: "A poolside home with four bedrooms and space for the whole group.",
  intro:
  "Looking for a luxury villa in Khopoli with pool? Canopy Crest has four bedrooms and room for up to 16 guests. Bring your family or friends and enjoy a break away from the usual rush.",
  detail:
  "Talk in the living room or share a meal in the dining room. Step out onto the lawn for fresh air. On warm days, cool off in your private swimming pool or sit back and enjoy the quiet. There is room for everyone to relax and enjoy time together. Ask our team about meals and easy access for your group before you book your stay.",
  locationName: "Chavani",
  directions:
    "Follow the exact Canopy Crest property pin in Chavani, Khopoli, to plan your arrival.",
  mapUrl:
    "https://www.google.com/maps/place/StayWillas+Canopy+Crest+Khopoli+%7C+Premium+Villa+with+Swimming+Pool/@18.7101381,73.3318344,17z/data=!3m1!4b1!4m6!3m5!1s0x3be80541e66fe4dd:0xf311fa62a65e318f!8m2!3d18.7101381!4d73.3344093!16s%2Fg%2F11zcgpz6w2",
  featured: [
    {
      src: canopyCrestPhotos.hero.src,
      alt: canopyCrestPhotos.hero.alt,
    },
    {
      src: canopyCrestPhotos.poolDay.src,
      alt: canopyCrestPhotos.poolDay.alt,
    },
    {
      src: canopyCrestPhotos.livingDining.src,
      alt: canopyCrestPhotos.livingDining.alt,
    },
  ],
  spaces: [
    {
      title: "Pool-facing bedrooms",
      src: canopyCrestPhotos.bedroom.src,
      alt: canopyCrestPhotos.bedroom.alt,
      text: "A bright bedroom with large garden-facing windows.",
    },
    {
      title: "The kitchen",
      src: canopyCrestPhotos.kitchen.src,
      alt: canopyCrestPhotos.kitchen.alt,
      text: "Counter space and built-in cabinets for everyday convenience.",
    },
    {
      title: "The bathroom",
      src: canopyCrestPhotos.bathroom.src,
      alt: canopyCrestPhotos.bathroom.alt,
      text: "A glass shower and bathtub for a comfortable stay.",
    },
    {
      title: "Outdoor games and seating",
      src: canopyCrestPhotos.gazebo.src,
      alt: canopyCrestPhotos.gazebo.alt,
      text: "An open-sided gazebo with outdoor seating and games.",
    },
    {
      title: "The villa and grounds",
      src: canopyCrestPhotos.overhead.src,
      alt: canopyCrestPhotos.overhead.alt,
      text: "See how the villa, lawn and pool sit within the green hillside setting.",
    },
    {
      title: "A quieter evening",
      src: canopyCrestPhotos.lawnEvening.src,
      alt: canopyCrestPhotos.lawnEvening.alt,
      text: "Outdoor seating on the lawn as the day winds down.",
    },
  ],
  highlights: [
    {
      icon: "pool",
      title: "Pool days, your way",
      text: "A private swimming pool for your group.",
    },
    {
      icon: "garden",
      title: "Room outdoors",
      text: "A spacious lawn and outdoor seating.",
    },
    {
      icon: "access",
      title: "A stay for the family",
      text: "Ask about wheelchair and senior access.",
    },
    {
      icon: "meals",
      title: "Meals made easy",
      text: "Meal options are available on request.",
    },
  ],
};

const nieevant: PropertyCopy = {
  eyebrow: "A HILLTOP VILLA IN KHOPOLI",
  summary:
    "A private pool, hillside views and room for up to 15 guests at Nieevant by Stay Willas.",
  intro:
    "Nieevant by Stay Willas is a 3-bedroom villa at Hatond Village, Khopoli. With 3 bathrooms and room for up to 15 guests, it is set on a green hilltop with open outdoor space.",
  detail:
    "Spend time by the private swimming pool, take in the valley from the balcony or terrace, and gather in the living and dining spaces. Air conditioning, Wi-Fi and private parking are listed amenities. Barbecue service is available for an additional charge; kitchen access is not included.",
  locationName: "Hatond Village",
  directions:
    "The villa is at Plot No. 8, Nalavade Farms, Hatond Village, Khopoli, Maharashtra 410205. Open the map pin for your route and confirm arrival instructions with the team.",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Plot%20No.%208%2C%20Nalavade%20Farms%2C%20Hatond%20Village%2C%20Khopoli%2C%20Maharashtra%2C%20India%2C%20410205",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Plot%20No.%208%2C%20Nalavade%20Farms%2C%20Hatond%20Village%2C%20Khopoli%2C%20Maharashtra%2C%20India%2C%20410205&z=13&output=embed",
  featured: [
    { src: nieevantPhotos.hero.src, alt: nieevantPhotos.hero.alt },
    { src: nieevantPhotos.bedroomOne.src, alt: nieevantPhotos.bedroomOne.alt },
    { src: nieevantPhotos.grounds.src, alt: nieevantPhotos.grounds.alt },
  ],
  spaces: [
    {
      title: "A hilltop home",
      src: nieevantPhotos.hero.src,
      alt: nieevantPhotos.hero.alt,
      text: "Aerial views of the villa and the green hills around it.",
    },
    {
      title: "A bedroom with hillside views",
      src: nieevantPhotos.bedroomOne.src,
      alt: nieevantPhotos.bedroomOne.alt,
      text: "Wake up beside a wide window looking out toward the hills.",
    },
    {
      title: "Room to breathe outdoors",
      src: nieevantPhotos.grounds.src,
      alt: nieevantPhotos.grounds.alt,
      text: "A closer look at the villa and the open space around it.",
    },
    {
      title: "A quiet second bedroom",
      src: nieevantPhotos.bedroomTwo.src,
      alt: nieevantPhotos.bedroomTwo.alt,
      text: "A comfortable place to unwind after a day by the pool.",
    },
    {
      title: "A third comfortable bedroom",
      src: nieevantPhotos.bedroomThree.src,
      alt: nieevantPhotos.bedroomThree.alt,
      text: "Settle into a restful room with space to make yourself at home.",
    },
  ],
  highlights: [
    {
      icon: "pool",
      title: "A private pool",
      text: "A swimming pool reserved for your stay.",
    },
    {
      icon: "view",
      title: "Above the valley",
      text: "A hilltop setting with open green views.",
    },
    {
      icon: "garden",
      title: "Outdoor breathing room",
      text: "A balcony, terrace and space to spend time outside.",
    },
    {
      icon: "meals",
      title: "Barbecue on request",
      text: "BBQ service is available for an additional charge.",
    },
  ],
  checkInTime: "1:00 PM",
  checkOutTime: "11:00 AM",
  priceNote:
    "Listed from ₹19,999 per night. Check with our team for the final rate and availability on your dates.",
  photoNote:
    "Current aerial photographs of Nieevant and its surroundings, marked with the Stay Willas logo.",
  houseRulesNote:
    "Pets and events are allowed according to the current listing. Kitchen access is not included. Please confirm event arrangements, any additional charges and designated smoking areas with the team before arrival.",
};

const casa: PropertyCopy = {
  eyebrow: "A HILLSIDE HOME IN PANCHGANI",
  summary: "Terracotta warmth, a private pool and a little valley air.",
  intro:
    "A four-bedroom hillside home in Panchgani for relaxed pool days and time together with up to 16 guests.",
  detail:
    "Warm terracotta architecture, a generous living hall and a private swimming pool. Enjoy the lawn and gazebo, take in the valley views, and ask about meals or a barbecue for your stay.",
  locationName: "Kaswand",
  directions:
    "Use the existing property pin in Kaswand, Panchgani, and confirm your arrival details with the booking team.",
  mapUrl: "https://www.google.com/maps?q=17.9040603,73.7732925",
  featured: [
    {
      src: `${casaBase}IMG-20260901-WA0061.jpg`,
      alt: "Casa De Reva's terracotta facade and pool at sunset",
    },
    {
      src: `${casaBase}IMG-20260901-WA0035.jpg`,
      alt: "Casa De Reva bedroom with an upholstered headboard",
    },
    {
      src: `${casaBase}IMG-20260901-WA0031.jpg`,
      alt: "Casa De Reva balcony seating overlooking the valley",
    },
  ],
  spaces: [
    {
      title: "Restful bedrooms",
      src: `${casaBase}IMG-20260901-WA0035.jpg`,
      alt: "Double bed and bedside lighting at Casa De Reva",
      text: "A comfortable bedroom with warm bedside lighting.",
    },
    {
      title: "Room to gather",
      src: `${casaBase}IMG-20260901-WA0043.jpg`,
      alt: "Casa De Reva living lounge with sofa seating and TV",
      text: "A family lounge for long conversations and shared evenings.",
    },
    {
      title: "Your own poolside",
      src: `${casaBase}IMG-20260901-WA0037.jpg`,
      alt: "Casa De Reva private swimming pool and deck",
      text: "A private swimming pool beside the villa.",
    },
    {
      title: "Valley-view moments",
      src: `${casaBase}casa-de-reva-balcony-beer.jpg`,
      alt: "Friends enjoying chilled beer with valley views on Casa De Reva balcony",
      text: "Balcony seating with an open panoramic view of the surrounding hills.",
    },
    {
      title: "Dine together",
      src: `${casaBase}IMG-20260901-WA0050.jpg`,
      alt: "Casa De Reva indoor dining area",
      text: "A dedicated dining area for your group's meals.",
    },
    {
      title: "The daily comforts",
      src: `${casaBase}IMG-20260901-WA0057.jpg`,
      alt: "Casa De Reva bathroom vanity and mirror",
      text: "Attached bathrooms with a washbasin and shower facilities.",
    },
  ],
  highlights: [
    {
      icon: "pool",
      title: "Pool days, your way",
      text: "The swimming pool is private to your group.",
    },
    {
      icon: "view",
      title: "Take in the valley",
      text: "Mountain views and balcony time.",
    },
    {
      icon: "garden",
      title: "Room outdoors",
      text: "A lawn and gazebo for slower afternoons.",
    },
    {
      icon: "meals",
      title: "Meals made easy",
      text: "Ask about chef and barbecue options.",
    },
  ],
};

const azureBliss: PropertyCopy = {
  eyebrow: "A PRIVATE MOUNTAIN RETREAT IN IGATPURI",
  summary:
    "A private 3-bedroom villa in Igatpuri for up to 15 guests, with a swimming pool, mountain views and spacious outdoor spaces.",
  intro:
    "Azure Bliss is a private 3 BHK villa in Igatpuri, Maharashtra, offering space for up to 15 guests. Enjoy a relaxed getaway surrounded by mountain views.",
  detail:
    "Spend your days by the private swimming pool, unwind in the gazebo, or enjoy the spacious lawn and pool loungers. As evening sets in, gather around the bonfire.",
  locationName: "Igatpuri",
  directions:
    "Use the Azure Bliss location pin in Igatpuri to plan your journey. Confirm the exact arrival location with the Stay Willas team before travelling.",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Azure+Bliss+Igatpuri+Maharashtra",
  featured: [
    { src: azureBlissPhotos.hero.src, alt: azureBlissPhotos.hero.alt },
    { src: azureBlissPhotos.photoFive.src, alt: azureBlissPhotos.photoFive.alt },
    { src: azureBlissPhotos.photoEight.src, alt: azureBlissPhotos.photoEight.alt },
  ],
  spaces: [
    {
      title: "Your private pool",
      src: azureBlissPhotos.photoFive.src,
      alt: azureBlissPhotos.photoFive.alt,
      text: "Enjoy relaxed poolside moments with your own private swimming pool.",
    },
    {
      title: "A gazebo to unwind",
      src: azureBlissPhotos.photoSeven.src,
      alt: azureBlissPhotos.photoSeven.alt,
      text: "A dedicated outdoor space to sit back and enjoy your getaway.",
    },
    {
      title: "Room to enjoy the outdoors",
      src: azureBlissPhotos.photoSix.src,
      alt: azureBlissPhotos.photoSix.alt,
      text: "A spacious lawn for time outdoors with family and friends.",
    },
    {
      title: "Mountain views",
      src: azureBlissPhotos.photoEight.src,
      alt: azureBlissPhotos.photoEight.alt,
      text: "Take in the mountain views surrounding Igatpuri.",
    },
  ],
  highlights: [
    {
      icon: "pool",
      title: "Your own swimming pool",
      text: "A private pool reserved for your group.",
    },
    {
      icon: "view",
      title: "Mountain surroundings",
      text: "Enjoy the mountain views from the property.",
    },
    {
      icon: "garden",
      title: "Spacious outdoor spaces",
      text: "A lawn, gazebo and pool loungers.",
    },
    {
      icon: "meals",
      title: "Evenings around the bonfire",
      text: "Make time for a relaxed bonfire evening.",
    },
  ],
};

const slatewood: PropertyCopy = {
  eyebrow: "3 BEDROOM PRIVATE INFINITY POOL VILLA",
  summary:
    "A private 3-bedroom villa on a landscaped 1.5-acre estate, with an infinity-edge pool, garden, lawn and gazebo.",
  intro:
    "Slatewood by Stay Willas is a private 3-bedroom villa set across a landscaped 1.5-acre estate. Each air-conditioned bedroom has an attached bathroom, and the shared living hall has two air conditioners and a kitchenette.",
  detail:
    "Spend time by the 14 × 22 ft infinity-edge pool, take a quiet break in the gazebo, or enjoy the garden, lawn and dedicated 6 × 35 ft turf. The pool is 4.5 ft deep, and parking for 3–4 cars is available on the upper level.",
  locationName: "Location shared by concierge",
  directions:
    "Ask the concierge for the exact address and arrival pin when planning your stay.",
  mapUrl:
    "https://wa.me/919619042310?text=Hi%20Stay%20Willas%2C%20please%20share%20Slatewood%27s%20location%20and%20arrival%20details.",
  featured: [
    {
      src: `${slatewoodBase}drive-slatewood-exterior-evening.webp`,
      alt: "Slatewood's pool and villa in evening light",
    },
    {
      src: `${slatewoodBase}drive-slatewood-estate-aerial.webp`,
      alt: "Aerial view of Slatewood, its infinity pool and outdoor grounds",
    },
    {
      src: `${slatewoodBase}drive-slatewood-living-room.webp`,
      alt: "The wide living room at Slatewood, arranged for time together",
    },
  ],
  spaces: [
    {
      title: "A generous living hall",
      src: `${slatewoodBase}drive-slatewood-living-room.webp`,
      alt: "The spacious shared living hall at Slatewood",
      text: "A comfortable place to gather, with two air conditioners and a kitchenette.",
    },
    {
      title: "Three private bedrooms",
      src: `${slatewoodBase}drive-slatewood-bedroom-window.webp`,
      alt: "A Slatewood bedroom with a window and double bed",
      text: "Each air-conditioned bedroom has its own attached bathroom.",
    },
    {
      title: "The infinity-edge pool",
      src: `${slatewoodBase}drive-slatewood-infinity-pool.webp`,
      alt: "The private infinity-edge pool at Slatewood",
      text: "A 14 × 22 ft pool with a depth of 4.5 ft.",
    },
    {
      title: "A garden gazebo",
      src: `${slatewoodBase}drive-slatewood-garden-gazebo.webp`,
      alt: "Covered outdoor seating beside Slatewood's pool",
      text: "Enjoy the garden, lawn and gazebo among plants that attract butterflies.",
    },
    {
      title: "A relaxed dining area",
      src: `${slatewoodBase}drive-slatewood-dining.webp`,
      alt: "The dining space inside Slatewood",
      text: "A comfortable shared space for meals and unhurried conversations.",
    },
    {
      title: "A convenient kitchenette",
      src: `${slatewoodBase}drive-slatewood-kitchenette.webp`,
      alt: "Slatewood's kitchenette and counter space",
      text: "A compact kitchenette sits just off the living area.",
    },
  ],
  photoNote:
    "Updated photographs of Slatewood's rooms and grounds, each marked with the Stay Willas logo.",
  highlights: [
    {
      icon: "pool",
      title: "An infinity-edge pool",
      text: "14 × 22 ft, with a depth of 4.5 ft.",
    },
    {
      icon: "garden",
      title: "Garden, lawn and gazebo",
      text: "Green spaces across a gently sloping 1.5-acre estate.",
    },
    {
      icon: "access",
      title: "A dedicated turf",
      text: "A 6 × 35 ft outdoor turf area.",
    },
    {
      icon: "view",
      title: "Private parking",
      text: "Space for 3–4 cars beside the villa on the upper level.",
    },
  ],
  houseRulesNote:
    "Ask the concierge to confirm any property-specific house rules before arrival.",
};

export const willowUnits = [
  {
    selection: "A",
    slug: "willow-peak-cottage-a",
    name: "Breeze",
    capacity: "Cottage A · up to 4",
  },
  {
    selection: "B",
    slug: "willow-peak-cottage-b",
    name: "Crest",
    capacity: "Cottage B · up to 4",
  },
  {
    selection: "C",
    slug: "willow-peak-cottage-c",
    name: "Heaven",
    capacity: "Cottage C · up to 4",
  },
  {
    selection: "ALL",
    slug: "willow-peak",
    name: "All three cottages",
    capacity: "All 3 cottages · up to 12",
  },
] as const;

export function getPropertyEditorial(villa: Villa) {
  const isWillow = villa.slug.startsWith("willow-peak");
  const unit = willowUnits.find((option) => option.slug === villa.slug);
  const cottage = isWillow && villa.slug !== "willow-peak";
  const copy =
    villa.slug === "the-angle-house"
      ? angle
      : isWillow
        ? willow
        : villa.slug === "canopy-crest"
          ? canopy
          : villa.slug === NIEEVANT_SLUG
  ? nieevant
  : villa.slug === "azure-bliss"
    ? azureBliss
    : villa.slug === "slatewood"
      ? slatewood
          : villa.slug === "blue-horizon"
  ? blueHorizon
  : villa.slug === "grand-x"
    ? grandX
    : ["casa-de-reva", "terra-cotta-villa"].includes(villa.slug)
                ? casa
                : null;
  const isSlatewoodPreview = villa.id === SLATEWOOD_PREVIEW_ID;
  const isSlatewoodLocationOnRequest =
    villa.slug === "slatewood" &&
    /^(location shared by (the )?concierge|location on request)$/i.test(villa.location.trim());
  const areaName = isSlatewoodPreview
    ? "All villas"
    : villa.slug === "slatewood"
      ? isSlatewoodLocationOnRequest
        ? "All villas"
        : villa.location.split(",").slice(-2, -1)[0]?.trim() || "All villas"
      : villa.location.includes("Karjat")
  ? "Karjat"
  : villa.location.includes("Khopoli")
  ? "Khopoli"
  : villa.location.includes("Panchgani")
    ? "Panchgani"
    : villa.location.includes("Igatpuri")
      ? "Igatpuri"
      : "Lonavala";
  const hasPool = villa.amenities.some((amenity) => /pool/i.test(amenity));
  const hasJacuzzi = villa.amenities.some((amenity) =>
    /jacuzzi/i.test(amenity),
  );
  const name = villa.slug === "willow-peak" ? "Willow Peak" : villa.name;
  const fallbackPhotos = villa.images
    .slice(0, 3)
    .map((src, index) => ({
      src,
      alt: `${villa.name} property view ${index + 1}`,
    }));
  const resolved: PropertyCopy = copy || {
    eyebrow: "YOUR PRIVATE STAY",
    summary: `A stay for up to ${villa.guests} guests in ${villa.location}.`,
    intro: villa.description.split(/\n\s*\n/)[0],
    detail: `${villa.bedrooms} bedrooms, ${villa.bathrooms} bathrooms and room for up to ${villa.guests} guests.`,
    locationName: villa.location.split(",")[0],
    directions:
      "Confirm the exact arrival pin with the booking team before travelling.",
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${villa.name} ${villa.location}`)}`,
    featured: fallbackPhotos,
    spaces: fallbackPhotos.map((photo, index) => ({
      ...photo,
      title: `A closer look ${index + 1}`,
      text: `A view of ${villa.name}.`,
    })),
    highlights: [],
  };
  const checkInTime = resolved.checkInTime ?? "2:00 PM";
  const checkOutTime = resolved.checkOutTime ?? "11:00 AM";
  const faqs = [
    {
      question: hasPool
        ? "Is the pool private?"
        : "Does the cottage have a private Jacuzzi?",
      answer: hasPool
        ? "Yes. The swimming pool is reserved for your group during your stay."
        : hasJacuzzi
          ? "Yes. Each Willow Peak cottage has its own private in-room Jacuzzi."
          : "Ask the team to confirm the facilities available with your booking.",
    },
    {
      question: "How many people can stay?",
      answer: `${name} accommodates up to ${villa.guests} guests, with ${villa.bedrooms} ${villa.bedrooms === 1 ? "bedroom" : "bedrooms"} and ${villa.bathrooms} ${villa.bathrooms === 1 ? "bathroom" : "bathrooms"}. The base rate includes up to ${villa.baseGuests} guests; each additional guest is ₹${villa.extraGuestFee.toLocaleString("en-IN")} per night.`,
    },
    ...(villa.slug === NIEEVANT_SLUG
      ? [
          {
            question: "Is there parking at Nieevant?",
            answer:
              "Yes. Private parking is listed at the property, with free and secure parking available on the premises.",
          },
          {
            question: "Is Nieevant suitable for families?",
            answer:
              "Yes. The listing describes the villa as suitable for families with children and older guests.",
          },
          {
            question: "Can we book a day visit or picnic?",
            answer:
              "Day visits can be arranged with advance booking. Contact the team to confirm group size, timings, facilities and any applicable charges.",
          },
          {
            question: "Can we host an event or celebration?",
            answer:
              "Events are allowed according to the current listing. Please share your plan and guest count in advance; approval and additional charges may apply.",
          },
          {
            question: "Are photo and video shoots allowed?",
            answer:
              "Commercial photography and filming are allowed with advance permission. Tell the team about your shoot so arrangements can be confirmed.",
          },
          {
            question: "Can guests use the kitchen?",
            answer:
              "Kitchen access is not included. The listing includes a refrigerator and barbecue service for an additional charge; ask the team about meal arrangements.",
          },
        ]
      : []),
    ...(villa.slug === "the-angle-house"
      ? [
          {
            question: "Where is The Angle House?",
            answer:
              "The Angle House is in Kamshet, near Lonavala. Use the exact map pin on this page to plan your drive and arrival.",
          },
          {
            question: "How do I check dates and rates?",
            answer:
              "Choose your check-in and check-out dates and guest count in the booking panel. You can review the live date-based rates and full stay quote before confirming.",
          },
        ]
      : []),
    ...(isWillow
      ? [
          {
            question: "Can I book one cottage or all three together?",
            answer:
              "Book Breeze, Crest or Heaven individually for up to four guests, or all three cottages together for up to 12. With an individual cottage booking, other cottages and shared outdoor areas may be used by other guests.",
          },
        ]
      : []),
    {
      question: "Can we arrange meals?",
      answer: villa.slug === NIEEVANT_SLUG
        ? "Meal or cook service is not confirmed in the listing. Contact our team to ask what can be arranged and whether additional charges apply."
        : "Ask our team about meal packages and chef services, including vegetarian and Jain options. Menus, dietary requests and charges are confirmed separately.",
    },
    {
      question: "Are pets welcome?",
      answer: villa.slug === NIEEVANT_SLUG || villa.slug === "the-angle-house"
        ? "Pets are allowed according to the current listing. Let the booking team know before arrival and confirm any requirements for your stay."
        : "Please confirm the pet policy and any house rules for your selected property with the booking team before reserving.",
    },
    ...(!cottage && villa.slug !== "slatewood"
      ? [
          {
            question: "How does the weekday offer work?",
            answer:
              "Use Stayw26 for 26% off eligible Monday-Thursday stays on qualifying villas. Review rates, inclusions and your final quote before reserving.",
          },
        ]
      : []),
    {
      question: "What are the check-in and check-out times?",
      answer: villa.slug === "slatewood"
        ? "Ask the concierge to confirm the check-in and check-out times for your reservation."
        : villa.slug === NIEEVANT_SLUG
        ? `Check-in is from ${checkInTime} and check-out is by ${checkOutTime}. Early check-in or late check-out is subject to availability and may have an additional charge.`
        : `Check-in is from ${checkInTime} and check-out is by ${checkOutTime}. Early arrival or late departure needs advance confirmation and is subject to availability.`,
    },
  ];
  return {
    ...resolved,
    name,
    locationName:
      villa.slug === "slatewood"
        ? isSlatewoodLocationOnRequest
          ? "Location shared by concierge"
          : villa.location.split(",")[0].trim()
        : resolved.locationName,
    mapUrl:
      villa.slug === "slatewood" && !isSlatewoodLocationOnRequest
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${villa.name} ${villa.location}`)}`
        : resolved.mapUrl,
    areaName,
    areaUrl: isSlatewoodPreview || villa.slug === "slatewood"
      ? "/villas"
      : `/areas/${areaName.toLowerCase()}`,
    isWillow,
    cottage,
    hasPool,
    hasJacuzzi,
    initialCottageSelection: unit?.selection ?? "A",
    faqs,
    eyebrow: cottage
      ? `WILLOW PEAK · COTTAGE ${unit?.selection}`
      : resolved.eyebrow,
    intro: cottage
      ? `${name} is a private one-bedroom A-frame cottage at Willow Peak, for a quiet Lonavala getaway with up to ${villa.guests} guests.`
      : resolved.intro,
    detail: cottage
      ? "An air-conditioned bedroom, an attached bathroom, your own Jacuzzi and a private sit-out. Enjoy the cottage at your own pace, with outdoor dining and garden areas shared across Willow Peak."
      : resolved.detail,
    photoNote: cottage
      ? "Photos show spaces across Willow Peak. Ask our team to confirm the exact photos of your selected cottage."
      : resolved.photoNote ?? "",
  };
}
