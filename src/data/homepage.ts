import type { CategoryPlaceholder } from "@/types/home";

import {
  Apartments,
  Resorts,
  Hotels,
  Theatre,
  Concerts,
  Movies,
  Conference,
  LoveLetterImage1,
  LoveLetterImage2,
  LoveLetterImage3,
  LoveLetterImage4,
  CarouselImage1,
  CarouselImage2,
} from "@/assets/svgImages";

export const staysPlaceholderCategories: CategoryPlaceholder[] = [
  {
    title: "Apartments",
    description:
      "Stay in apartments close to markets, nightlife, and culture. Perfect for feeling at home while exploring Nigeria",
    buttonText: "View listings",
    buttonHref: "",
    image: Apartments,
    imageAlt: "",
    reversed: false,
  },
  {
    title: "Resorts",
    description:
      "Surround yourself with the lush surroundings of Nigerian resorts with all-inclusive service and unforgettable views",
    buttonText: "View listings",
    buttonHref: "",
    image: Resorts,
    imageAlt: "",
    reversed: true,
  },
  {
    title: "Hotels",
    description:
      "Feel the drama, the rhythm, and the raw emotion of performances that celebrate our roots and our future",
    buttonText: "View listings",
    buttonHref: "",
    image: Hotels,
    imageAlt: "",
    reversed: false,
  },
];

export const eventsPlaceholderCategories: CategoryPlaceholder[] = [
  {
    title: "Theatre",
    description:
      "Stay in apartments close to markets, nightlife, and culture. Perfect for feeling at home while exploring Nigeria",
    buttonText: "View events",
    buttonHref: "",
    image: Theatre,
    imageAlt: "",
    reversed: false,
  },
  {
    title: "Concerts",
    description:
      "Dance all night to the sounds of Afrobeats legends & soulful live bands that'll leave music in your ears and joy in your heart",
    buttonText: "View events",
    buttonHref: "",
    image: Concerts,
    imageAlt: "",
    reversed: true,
  },
  {
    title: "Movies",
    description:
      "Enjoy the latest blockbusters and indie gems at cinemas, open-air screenings, and community film nights",
    buttonText: "View events",
    buttonHref: "",
    image: Movies,
    imageAlt: "",
    reversed: false,
  },
  {
    title: "Seminars & Conferences",
    description:
      "Grow your mind and expand your network at Nigeria’s leading industry events",
    buttonText: "View events",
    buttonHref: "",
    image: Conference,
    imageAlt: "",
    reversed: true,
  },
];

export const loveLetterContent = {
  country: "Nigeria",
  paragraphs: [
    "Dear Traveler,",
    "I am the laughter spilling from a Lagos street at night, the taste of jollof kissed by smoky firewood, the beat of talking drums calling you to dance.",
    "I am the sunrise over Obudu's green hills the ancient whispers carved into Olumo Rock, the cool embrace of Erin-Ijesha's waterfalls.",
    "I am owambe weekends where colours bloom like hibiscus, markets that hum with the music of bargaining voices, and stories passed from elders that turn strangers into family.",
    "I am more than the places you'll see; I am the people you'll meet, the flavours you'll crave, the memories that will call you back long after you've gone.",
    "Come walk my paths, taste my seasons, and let my spirit wrap around your heart.",
    "Because here, in my arms, you will not just travel, you will belong.",
    "Yours always,",
  ],
};

export const featuredStateCards = [
  { image: LoveLetterImage1, state: "Explore Calabar" },
  { image: LoveLetterImage2, state: "Explore Lagos" },
  { image: LoveLetterImage3, state: "Explore Abuja" },
  { image: LoveLetterImage4, state: "Explore Kaduna" },
];

export const NigeriaImages = [CarouselImage1, CarouselImage2, CarouselImage1];