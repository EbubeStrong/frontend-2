import { FormField } from "@/types";
import type { Option, ProfileFormState, ProfileNavItem } from "@/types/profile";

// --- Profile Navigation Items ---

export const profileNavItems: ProfileNavItem[] = [
  {
    routePath: "/profile/personal-info",
    label: "Personal Information",
    section: "personal-info",
    iconName: "user",
  },
  {
    routePath: "/profile/payment-methods",
    label: "Payment Methods",
    section: "payment-methods",
    iconName: "card",
  },
  {
    routePath: "/profile/reservations",
    label: "Reservations & Trips",
    section: "reservations",
    iconName: "reservation",
  },
  {
    routePath: "/profile/referrals",
    label: "Referrals & Rewards",
    section: "referrals",
    iconName: "handshake",
  },
  {
    routePath: "/profile/security",
    label: "Security & Privacy",
    section: "security",
    iconName: "lock",
  },
  {
    routePath: "/profile/settings",
    label: "Settings & Preferences",
    section: "settings",
    iconName: "settings",
  },
  {
    routePath: "/profile/help",
    label: "Help & Feedback",
    section: "help",
    iconName: "help",
  },
];

// --- Wallet Card Images ---
export const walletImages: string[] = [
  "/images/ProfileCardOne.png",
  "/images/ProfileCardTwo.png",
  "/images/ProfileCardThree.png",
];

// --- Profile Section Titles ---
export const sectionTitles: Record<string, string> = {
  "personal-info": "Personal Information",
  "payment-methods": "Payment Methods",
  "reservations": "Reservations & Trips",
  "referrals": "Referrals & Rewards",
  "security": "Security & Privacy",
  "settings": "Settings & Preferences",
  "help": "Help & Feedback",
};

// --- Payment Method Options ---
export const paymentMethod: FormField[] = [
  {
    id: "payment",
    label: "Select Default payment Option",
    type: "select",
    options: ["Roots & Routes Wallet", "Paypal Wallet", "Stripe Payment", "PayStack Wallet"],
    value: "Roots & Routes Wallet",
  },
];

// --- Countries List ---
export const countries: string[] = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
];

// --- Hobbies & Interests ---
export const hobbies: string[] = [
  "Skating",
  "Hiking",
  "Cooking",
  "Animals",
  "Photography",
];

// ===== PROFILE INFORMATION FORM OPTIONS =====

export const countryOptions: Option[] = [
  { value: "united-states", label: "United States of America" },
  { value: "canada", label: "Canada" },
  { value: "nigeria", label: "Nigeria" },
  { value: "south-africa", label: "South Africa" },
  { value: "ghana", label: "Ghana" },
  { value: "ethiopia", label: "Ethiopia" },
  { value: "morocco", label: "Morocco" },
  { value: "kenya", label: "Kenya" },
  { value: "france", label: "France" },
  { value: "united-kingdom", label: "United Kingdom" },
];

export const spokenLanguageOptions: Option[] = [
  { value: "english", label: "English" },
  { value: "french", label: "French" },
  { value: "spanish", label: "Spanish" },
  { value: "yoruba", label: "Yoruba" },
  { value: "igbo", label: "Igbo" },
  { value: "hausa", label: "Hausa" },
];

export const hobbyOptions: Option[] = [
  { value: "photography", label: "Photography" },
  { value: "hiking", label: "Hiking" },
  { value: "food-tours", label: "Food Tours" },
  { value: "cultural-events", label: "Cultural Events" },
  { value: "reading", label: "Reading" },
  { value: "music", label: "Music" },
];

export const genderOptions: Option[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

export const petOwnerOptions: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export const stateOptions: Option[] = [
  { value: "california", label: "California" },
  { value: "texas", label: "Texas" },
  { value: "new-york", label: "New York" },
  { value: "florida", label: "Florida" },
];

export const cityOptions: Option[] = [
  { value: "los-angeles", label: "Los Angeles" },
  { value: "new-york-city", label: "New York City" },
  { value: "houston", label: "Houston" },
  { value: "miami", label: "Miami" },
];

export const phoneCodeOptions: Option[] = [
  { value: "+1", label: "+1 (US)" },
  { value: "+44", label: "+44 (UK)" },
  { value: "+234", label: "+234 (NG)" },
  { value: "+27", label: "+27 (ZA)" },
];

export const verificationTypeOptions: Option[] = [
  { value: "international-passport", label: "International Passport" },
  { value: "national-id", label: "National ID" },
  { value: "drivers-licence", label: "Driver's Licence" },
  { value: "voters-card", label: "Voter's Card" },
];

export const initialProfileFormState: ProfileFormState = {
  dateOfBirth: new Date("1992-12-24T00:00:00"),
  countryOfResidence: "united-states",
  nationality: "united-states",
  gender: "female",
  spokenLanguages: ["english", "french"],
  petOwner: "yes",
  address: "221B Market Street, Downtown",
  state: "california",
  city: "los-angeles",
  zipCode: "90001",
  phoneCode: "+1",
  phoneNumber: "(213) 555-0197",
  emergencyCode: "+1",
  emergencyContact: "(917) 555-0120",
  countriesVisited: ["ethiopia", "nigeria", "south-africa", "morocco"],
  countriesToVisit: ["ghana", "kenya", "france"],
  hobbiesAndInterest: ["photography", "hiking", "food-tours"],
  aboutMe:
    "Hi, I am Sarah Philips!\n\nBy day, I am a business traveler, hopping from one meeting to another, sealing deals and chasing success. But once the work is done, I trade boardrooms for bustling markets, skyscrapers for safari plains, and conference calls for cultural deep dives.\n\nAfrica is my playground. I have sipped coffee in Ethiopia, danced to Afrobeat in Lagos, hiked Table Mountain in Cape Town, and bargained like a pro in Marrakech. Every trip is a new story, every destination a fresh adventure.\n\nI do not just travel; I collect experiences, flavors, and friendships. Who says business and pleasure do not mix?",
  verificationType: "international-passport",
  idNumber: "",
  verificationStatus: "Identity Unverified",
  idDocumentName: "",
};
