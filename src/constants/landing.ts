// constants/landing.ts
export const OPENED_FROM_LANDING_KEY = "openedFromLanding";

export const DEFAULT_COUNTRY = "Nigeria";

import {
  Lp01, Lp02, Lp03, Lp04,
  Lp05, Lp06, Lp07, Lp08,
  Lp09, Lp10, Lp11, Lp12,
} from "@/assets/images";

const LANDING_IMAGES = [
  Lp01, Lp02, Lp03, Lp04,
  Lp05, Lp06, Lp07, Lp08,
  Lp09, Lp10, Lp11, Lp12,
];

// Descriptive titles to match the video's aesthetic
const TITLES = [
  "Urban Exploration", "Ancestral Rites", "City Skylines", "Tribal Grace",
  "Modern Architecture", "Cultural Heritage", "Golden Hour", "Traditional Mask",
  "Lagos Pulse", "Wild Spirit", "Hidden Routes", "Rooted History"
];

export const FEATURE_IMAGES = LANDING_IMAGES.map((Component, index) => ({
  id: index + 1,
  Component,
  alt: TITLES[index] || `Feature ${index + 1}`,
}));