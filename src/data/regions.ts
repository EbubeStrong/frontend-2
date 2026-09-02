import {
  LoveLetterImage1,
  LoveLetterImage2,
  LoveLetterImage3,
  CarouselImage1,
  CarouselImage2,
} from "@/assets/svgImages";
import { Lp01 } from "@/assets/images";
import type { Regions } from "@/types/cities";

const regions: Regions = [
  {
    title: "South-West Nigeria",
    cities: [
      {
        name: "Lagos",
        tagName: "Explore Lagos",
        slug: "lagos",
        image: LoveLetterImage2,
        description:
          "The vibrant economic and cultural hub of Nigeria, renowned for its nightlife, beaches (like Tarkwa Bay), creative festivals, markets, and buzzing street life",
      },
      {
        name: "Ibadan",
        tagName: "Explore Ibadan",
        slug: "ibadan",
        image: CarouselImage1,
        description:
          "A historic city with broad streets, rich culture, and a strong culinary scene.",
      },
    ],
  },
  {
    title: "South-South Nigeria",
    cities: [
      {
        name: "Calabar",
        tagName: "Explore Calabar",
        slug: "calabar",
        image: LoveLetterImage1,
        description:
          "Often called the “tourism capital of Nigeria,” it's famed for the Calabar Carnival (Africa's biggest street party), Millennium Park, Tinapa Resort, Tortuga Island, and the Drill Ranch wildlife conservation center",
      },
      {
        name: "Port Harcourt",
        tagName: "Explore Port Harcourt",
        slug: "port-harcourt",
        image: CarouselImage2,
        description:
          "A lively riverside city known for food, nightlife, and business activity.",
      },
    ],
  },
  {
    title: "South-East Nigeria",
    cities: [
      {
        name: "Enugu",
        tagName: "Explore Enugu",
        slug: "enugu",
        image: LoveLetterImage3,
        description:
          "Known as the “Coal City,” popular for its rolling hills, Ngwo Pine Forest, Awhum Waterfall, and lively cultural festivals such as Mmanwu and New Yam",
      },
      {
        name: "Owerri",
        tagName: "Explore Owerri",
        slug: "owerri",
        image: Lp01,
        description:
          "A city recognized for hospitality, entertainment, and a vibrant urban pace.",
      },
    ],
  },
  {
    title: "North-Central Nigeria",
    cities: [
      {
        name: "Abuja",
        tagName: "Explore Abuja",
        slug: "abuja",
        image: LoveLetterImage1,
        description:
          "Nigeria’s purpose-built capital blends modern architecture with natural sights like Aso Rock, Millennium Park, and Jabi Lake.",
      },
      {
        name: "Jos",
        tagName: "Explore Jos",
        slug: "jos",
        image: CarouselImage1,
        description:
          "Set on the Jos Plateau, known for cooler climate, scenic rock formations, and cultural festivals.",
      },
    ],
  },
  {
    title: "North-West Nigeria",
    cities: [
      {
        name: "Kano",
        tagName: "Explore Kano",
        slug: "kano",
        image: CarouselImage2,
        description:
          "One of West Africa’s oldest trading hubs, Kano is known for its ancient city walls, dye pits, Kurmi Market, and the vibrant Durbar Festival.",
      },
      {
        name: "Sokoto",
        tagName: "Explore Sokoto",
        slug: "sokoto",
        image: LoveLetterImage2,
        description:
          "A historic city and center of Islamic learning, Sokoto features rich cultural heritage and traditional markets.",
      },
    ],
  },
  {
    title: "North-East Nigeria",
    cities: [
      {
        name: "Bauchi",
        tagName: "Explore Bauchi",
        slug: "bauchi",
        image: Lp01,
        description:
          "Gateway to Yankari National Park, Bauchi is popular for wildlife safaris, warm springs, and a mix of Hausa-Fulani architecture and history.",
      },
      {
        name: "Maiduguri",
        tagName: "Explore Maiduguri",
        slug: "maiduguri",
        image: LoveLetterImage3,
        description:
          "A regional commercial hub with markets, cultural centers, and historic sites reflecting the region's heritage.",
      },
    ],
  },
];

export default regions;
