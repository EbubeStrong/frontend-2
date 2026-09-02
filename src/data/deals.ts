import type { DealData } from "@/types/mocks";
import {
  ZumaRockResort1,
  ZumaRockResort2,
  ZumaRockResort3,
  Breakfast,
  ResortTour,
} from "@/assets/svgImages";

// export type { AccessType, DealData } from "@/types/mocks";

export const placeholderDeals: DealData[] = [
  {
    image: ZumaRockResort1,
    title: "Zuma Rock Resort",
    city: "Daura",
    state: "Niger",
    rating: 5,
    reviewCount: 47,
    includes: [
      { icon: Breakfast, label: "Breakfast" },
      { icon: ResortTour, label: "Resort Tour" },
    ],
    price: 1250000,
    accessType: "General Access",
    oldPrice: 1250000,
    currency: "₦",
    subtitle: "Incl. flight + Accommodation ",
  },
  {
    image: ZumaRockResort2,
    title: "Zuma Rock Resort",
    city: "Daura",
    state: "Niger",
    rating: 5,
    reviewCount: 47,
    includes: [
      { icon: Breakfast, label: "Breakfast" },
      { icon: ResortTour, label: "Resort Tour" },
    ],
    price: 1250000,
    oldPrice: 1250000,
    currency: "₦",
    accessType: "VIP Access",
    subtitle: "Incl. flight + Accommodation ",
  },
  {
    image: ZumaRockResort3,
    title: "Zuma Rock Resort",
    city: "Daura",
    state: "Niger",
    rating: 5,
    reviewCount: 47,
    includes: [
      { icon: Breakfast, label: "Breakfast" },
      { icon: ResortTour, label: "Resort Tour" },
    ],
    price: 1250000,
    accessType: "General Access",
    oldPrice: 1250000,
    currency: "₦",
    subtitle: "Incl. flight + Accommodation ",
  },
  {
    image: ZumaRockResort2,
    title: "Zuma Rock Resort",
    city: "Daura",
    state: "Niger",
    rating: 5,
    reviewCount: 47,
    includes: [
      { icon: Breakfast, label: "Breakfast" },
      { icon: ResortTour, label: "Resort Tour" },
    ],
    price: 1250000,
    oldPrice: 1250000,
    currency: "₦",
    accessType: "VIP Access",
    subtitle: "Incl. flight + Accommodation ",
  },
];

