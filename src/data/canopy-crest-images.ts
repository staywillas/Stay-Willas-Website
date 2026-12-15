export type CanopyCrestPhoto = {
  src: string;
  alt: string;
  caption: string;
};

const base = "/assets/villas/canopy-crest/refresh/";

export const canopyCrestPhotos = {
  hero: {
    src: `${base}drone-villa-pool.webp`,
    alt: "Aerial view of Canopy Crest private pool villa in Khopoli, surrounded by lush greenery",
    caption: "Canopy Crest from above",
  },
  poolAerial: {
    src: `${base}drone-pool-side.webp`,
    alt: "Aerial-side view of Canopy Crest private swimming pool beside the villa, with lush greenery surrounding the property",
    caption: "Private pool and villa",
  },
  overhead: {
    src: `${base}drone-overhead-estate.webp`,
    alt: "Overhead aerial view of Canopy Crest villa in Khopoli, featuring a private swimming pool, landscaped lawn and gazebo surrounded by greenery",
    caption: "The villa and its grounds",
  },
  exterior: {
    src: `${base}villa-front.webp`,
    alt: "Front exterior of Canopy Crest private pool villa in Khopoli, featuring a landscaped lawn, palm trees and swimming pool",
    caption: "Villa frontage",
  },
  poolDay: {
    src: `${base}pool-and-lawn-day.webp`,
    alt: "Private swimming pool at Canopy Crest villa in Khopoli, with a flamingo float, poolside seating and a lush green garden",
    caption: "Pool and lawn",
  },
  lawnEvening: {
    src: `${base}lawn-seating-evening.webp`,
    alt: "Canopy Crest private pool villa in Khopoli featuring a spacious lawn, outdoor dining and poolside seating at dusk",
    caption: "Evening on the lawn",
  },
  livingDining: {
    src: `${base}living-dining-room.webp`,
    alt: "Canopy Crest villa in Khopoli featuring a spacious living and dining area with comfortable sofas, a dining table and modern interiors",
    caption: "Living and dining",
  },
  bedroom: {
    src: `${base}bedroom.webp`,
    alt: "Canopy Crest villa in Khopoli featuring a comfortable bedroom with a king-size bed, large windows overlooking greenery and elegant interiors",
    caption: "A bright bedroom",
  },
  bathroom: {
    src: `${base}bathroom.webp`,
    alt: "Modern bathroom at Canopy Crest villa in Khopoli, featuring a glass-enclosed shower, stylish countertop washbasin and bathtub",
    caption: "Bathroom",
  },
  kitchen: {
    src: `${base}kitchen.webp`,
    alt: "Modern kitchen at Canopy Crest private pool villa in Khopoli, featuring wooden cabinets, a black granite countertop and refrigerator",
    caption: "Kitchen",
  },
  gazebo: {
    src: `${base}gazebo-games.webp`,
    alt: "Open-sided gazebo with traditional charpoy seating and tables at Canopy Crest, a private pool villa in Khopoli surrounded by greenery",
    caption: "Gazebo and games",
  },
  valley: {
    src: `${base}drone-valley-villa.webp`,
    alt: "Aerial view of Canopy Crest private pool villa in Khopoli, nestled in a lush green valley with a swimming pool, gazebo and landscaped grounds",
    caption: "A green valley setting",
  },
} satisfies Record<string, CanopyCrestPhoto>;

export const canopyCrestGallery: CanopyCrestPhoto[] = Object.values(canopyCrestPhotos);
