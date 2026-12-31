import type { ImageCollectionItem } from "./galleryTypes";

export type SummerCampImageSection = "Workshop Highlights";

export const summerCampImageSections: {
  section: SummerCampImageSection;
  title: string;
  description: string;
  items: ImageCollectionItem[];
}[] = [
  {
    section: "Workshop Highlights",
    title: "Glimpses of the Previous Summer Camps",
    description:
      "Interactive activities, dance choreography, young entrepreneur stalls, and live music",
    items: [
      {
        title: "Glass Painting Workshop Activity",
        description: "Hands-on creative glass art & vibrant pigments",
        image: "/images/summer-camp/glass-painting.jpg",
        alt: "Glass painting workshop activity",
      },
      {
        title: "The Little Dancers Movement Lab",
        description: "Rhythm, stage confidence & joyful movement",
        image: "/images/summer-camp/dance-lab.jpg",
        alt: "Children at the Little Dancers movement lab",
      },
      {
        title: "Mango Festival & Young Entrepreneur Stalls",
        description: "Hands-on buying, selling & creative culinary booths",
        image: "/images/summer-camp/mango-festival.jpg",
        alt: "Mango festival and young entrepreneur stalls",
      },
      {
        title: "Sunflower Craft & Sunlit Creations",
        description: "Multi-medium papercraft & radiant floral designs",
        image: "/images/summer-camp/sunflower-craft.jpg",
        alt: "Sunflower craft and creative projects",
      },
      {
        title: "Camp Celebrations & Collaborative Murals",
        description: "Expressive team painting & joyous energy",
        image: "/images/summer-camp/collaborative-murals.jpg",
        alt: "Campers creating collaborative murals",
      },
      {
        title: "Game Zone & Saturday Fun",
        description: "Active team games, laughter & peer bonding",
        image: "/images/summer-camp/game-zone.jpg",
        alt: "Camp game zone and Saturday activities",
      },
      {
        title: "First Song Performance",
        description: "Musical vocals, group harmony & stage presence",
        image: "/images/summer-camp/song-performance.jpg",
        alt: "Students performing a song together",
      },
    ],
  },
];
