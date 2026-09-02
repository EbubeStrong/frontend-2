import {
  CityImage,
  CityAbuja,
  CityPortHarcourt,
  Lp01,
  Lp02,
  Lp03,
  Lp04,
  Lp05,
  Lp06,
  Lp07,
  Lp08,
  Lp11,
} from "@/assets/images";
import { LoveLetterImage3 } from "@/assets/svgImages";
import { CityAttractionItem } from "@/types/cities";

export const cities = [
  {
    slug: "lagos",
    name: "Lagos",
    heading: "It's going down in",
    subheading: "Gidi Town",
    image: CityImage,
  },

  {
    slug: "abuja",
    name: "Abuja",
    heading: "See your travel plans change - ",
    subheading: "Abuja",
    image: CityAbuja,
  },
  {
    slug: "port-harcourt",
    name: "Port Harcourt",
    heading: "See your travel plans change - ",
    subheading: "PH City",
    image: CityPortHarcourt,
  },
  {
    slug: "enugu",
    name: "Enugu",
    heading: "See your travel plans change - ",
    subheading: "Coal City",
    image: LoveLetterImage3,
  },
];

 export const attractions: CityAttractionItem[] = [
    {
      id: "lekki-conservation",
      navigationLabel: "Lekki Conservation Center",
      title: "Lekki Conservation Centre",
      description:
        "Escape the Lagos buzz at Lekki Conservation Centre — where mangroves, monkeys, and Africa’s longest canopy walk create the perfect eco-adventure.",
      images: [
        { image: Lp11, alt: "Lekki Conservation Centre" },
        { image: Lp02, alt: "Attraction" },
      ],
      callToAction: { label: "See listings", href: "/accommodation" },
      location: { latitude: 6.4418, longitude: 3.5346, zoom: 5 },
    },
    {
      id: "landmark-beach",
      navigationLabel: "Landmark Beach",
      title: "Landmark Beach",
      description:
        "Sun, sand, and good vibes — a popular beachfront spot for hangouts, food, and live events.",
      images: [{ image: Lp03, alt: "Landmark Beach" }],
      callToAction: { label: "See listings", href: "/accommodation" },
      location: { latitude: 6.4281, longitude: 3.4256, zoom: 5 },
    },
    {
      id: "murtala-airport",
      navigationLabel: "Murtala Mohammed Airport",
      title: "Murtala Mohammed Airport",
      description:
        "Your main gateway into Lagos — close-by stays make late arrivals and early flights easy.",
      images: [{ image: Lp04, alt: "Murtala Mohammed Airport" }],
      callToAction: { label: "See listings", href: "/accommodation" },
      location: { latitude: 6.5774, longitude: 3.3212, zoom: 5 },
    },
    {
      id: "muri-okunola-park",
      navigationLabel: "Muri Okunola Park",
      title: "Muri Okunola Park",
      description: "A peaceful park in Victoria Island great for evening strolls and picnics.",
      images: [{ image: Lp05, alt: "Muri Okunola Park" }],
      callToAction: { label: "See listings", href: "/accommodation" },
      location: { latitude: 6.4375, longitude: 3.4216, zoom: 5 },
    },
    {
      id: "fela-shrine",
      navigationLabel: "Fela Shrine",
      title: "Fela Shrine",
      description: "Experience live Afrobeat and cultural nights at the legendary Fela Shrine.",
      images: [{ image: Lp06, alt: "Fela Shrine" }],
      callToAction: { label: "See listings", href: "/accommodation" },
      location: { latitude: 6.4532, longitude: 3.4201, zoom: 5 },
    },
    {
      id: "nike-art-gallery",
      navigationLabel: "Nike Art Gallery",
      title: "Nike Art Gallery",
      description: "One of the largest art galleries in West Africa showcasing contemporary African art.",
      images: [{ image: Lp07, alt: "Nike Art Gallery" }],
      callToAction: { label: "See listings", href: "/accommodation" },
      location: { latitude: 6.4438, longitude: 3.4200, zoom: 5 },
    },
    {
      id: "whispering-palm-resort",
      navigationLabel: "Whispering Palm resort",
      title: "Whispering Palm Resort",
      description: "A serene resort perfect for weekend getaways and family stays.",
      images: [{ image: Lp08, alt: "Whispering Palm Resort" }],
      callToAction: { label: "See listings", href: "/accommodation" },
      location: { latitude: 6.4000, longitude: 3.4500, zoom: 5 },
    },
  ];

export const getCityBySlug = (slug: string) =>
  cities.find((city) => city.slug === slug);