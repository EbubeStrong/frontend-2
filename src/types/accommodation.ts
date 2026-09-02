// ===== ACCOMMODATION TYPES =====
export type AccommodationType =
  | "room"
  | "bedsitter"
  | "apartment"
  | "duplex"
  | "condo"
  | "bungalow"
  | "hotel"
  | "resort"
  | "chalet";

export type ListingTier = "regular" | "premium";

export type Currency = "NGN";

// ===== MAIN ACCOMMODATION INTERFACE =====

export interface Accommodation {
  id: string;

  // Basic identity
  title: string; // "4 Bedroom Bungalow"
  slug: string;
  type: AccommodationType;
  description: string;

  // Location
  location: AccommodationLocation;

  // Host
  host: Host;

  // Capacity
  capacity: AccommodationCapacity;

  // Size
  size?: number; // in sqm, e.g., 20

  // Bed info
  bedType?: string; // "1 King Bed", "2 Queen Beds"

  // Pricing
  pricing: AccommodationPricing;

  // Ratings
  rating: AccommodationRating;

  // Features & highlights
  features: AccommodationFeature[];

  // Amenities
  amenities: Amenities;

  // Policies
  policies: AccommodationPolicies;

  // Check-in/out times
  checkInTime: string; // "2:00 PM"
  checkOutTime: string; // "12:00 PM"

  // Access
  accessMethods?: string[]; // ["Access code needed", "Front door"]

  // Availability
  availability: Availability;

  // Status flags
  isAvailable: boolean;
  isRefundable: boolean;
  reservationAvailable: boolean; // supports "Reserve now, Pay Later"

  // Listing tier
  listingTier: ListingTier;

  // Suitable for
  suitableFor?: string[]; // ["Businesses", "Families"]

  // Media
  coverImage: string;
  images: AccommodationImage[];

  // FAQ
  faq?: FAQItem[];

  // Meta
  createdAt: string;
  updatedAt: string;
}

// ===== LOCATION =====
export interface AccommodationLocation {
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// ===== HOST =====
export interface Host {
  id: string;
  name: string;
  avatarUrl?: string;
  isVerified: boolean;
  isSuperhost?: boolean;
  responseRate?: number; // percentage, e.g., 100
  responseTime?: string; // "Within 1 hour", "Typically responds in 30 mins"
  experience?: string; // "10 years"
  bio?: string; // About the host description
}

// ===== CAPACITY =====
export interface AccommodationCapacity {
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  unitsAvailable: number;
}

// ===== PRICING =====
export interface AccommodationPricing {
  pricePerNight: number;
  currency: Currency;
  cautionDeposit?: number;
  serviceCharge?: number;
  vat?: number;
  discounts?: PricingDiscount[];
}

export interface PricingDiscount {
  label: string;
  percentage: number;
}

// ===== RATING =====
export interface AccommodationRating {
  average: number; 
  count: number; 
}

// ===== FEATURES =====
export type AccommodationFeatureKey =
  | "reserve_now_pay_later"
  | "fully_refundable"
  | "no_reservation"
  | "refundable_caution_deposit"
  | "free_parking"
  | "free_wifi"
  | "pet_friendly"
  | "soundproof"
  | "room_service"
  | "sea_view"
  | "ocean_view"
  | "pool"
  | "spa"
  | "gym"
  | "restaurant"
  | "bar"
  | "accessibility_options"
  | "family_friendly"
  | "suitable_for_businesses"
  | "parasol";

export interface AccommodationFeature {
  key: AccommodationFeatureKey | string;
  label: string;
  icon?: string;
}

// ===== IMAGES =====
export interface AccommodationImage {
  id: string;
  url: string;
  alt?: string;
  isCover?: boolean;
  order: number;
}

// ===== AMENITIES =====
export interface Amenities {
  bathroom?: AmenityItem[];
  bedroom?: AmenityItem[];
  entertainment?: AmenityItem[];
  outdoor?: AmenityItem[];
  general?: AmenityItem[];
  accessibility?: AmenityItem[];
  parking?: AmenityItem[];
  kitchen?: AmenityItem[];
}

export interface AmenityItem {
  key: string; // "bathtub"
  label: string; // "Bathtub"
  icon?: string; // icon key for frontend
}

// ===== POLICIES =====
export interface AccommodationPolicies {
  checkIn?: PolicySection;
  checkOut?: PolicySection;
  pets?: PolicySection;
  children?: PolicySection;
  cancellation: CancellationPolicy;
  houseRules?: string[];
}

// ===== UI PROPS =====
export type AccommodationCardProps = {
  title: string;
  location: string;
  rating: number;
  reviews: number;
  price: string;
  image: string;
  tag?: string;
};

export interface PolicySection {
  title: string;
  rules: string[];
}

export interface CancellationPolicy {
  type: "flexible" | "moderate" | "strict" | "non_refundable";
  rules: string[];
  fullRefundDeadlineHours?: number; // e.g., 72 hours before check-in
}

// ===== AVAILABILITY =====

export interface Availability {
  availableFrom: string;
  availableTo: string;
  minNights?: number;
  maxNights?: number;
  blackoutDates?: string[];
}

// ===== FAQ =====

export interface FAQItem {
  question: string;
  answer: string;
}

// ===== REVIEWS =====

export interface Review {
  id: string;
  user: ReviewUser;
  rating: number; // overall rating
  categoryRatings?: ReviewCategoryRatings;
  stayDuration?: string; // "7 nights"
  title?: string;
  comment: string;
  createdAt: string;
}

export interface ReviewUser {
  name: string;
  avatarUrl?: string;
  location?: string;
}

export interface ReviewCategoryRatings {
  location?: number;
  checkIn?: number;
  cleanliness?: number;
  communication?: number;
  amenities?: number;
  value?: number;
}

// ===== BOOKING =====

export interface CreateBookingPayload {
  accommodationId: string;

  // Dates
  checkIn: string;
  checkOut: string;

  // Guests
  guests: BookingGuests;
  units: number;

  // Traveler info
  travelerInfo: TravelerInfo;

  // Payment
  paymentOption: PaymentOption;
  paymentMethod: PaymentMethod;
  cardDetails?: CardDetails;
  walletDetails?: WalletDetails;

  // Billing
  billingAddress: BillingAddress;

  // Optional
  couponCode?: string;
  specialRequest?: string;

  // Consents
  agreeToTerms: boolean;
  receiveTextMessages?: boolean;
}

export interface BookingGuests {
  adults: number;
  children: number;
  infants: number;
}

export type PaymentOption = "pay_now" | "reservation";

export type PaymentMethodType = "card" | "wallet" | "third_party";

export interface PaymentMethod {
  type: PaymentMethodType;
  provider?: string; // for wallet/third party: "paystack", "flutterwave", etc.
}

export interface CardDetails {
  cardId?: string; // if using saved card
  nameOnCard: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  saveForFuture?: boolean;
}

export interface WalletDetails {
  walletProvider: string;
  walletId?: string;
}

export interface TravelerInfo {
  name: string;
  email: string;
  phoneCountryCode: string;
  phoneNumber: string;
}

export interface BillingAddress {
  streetAddress: string;
  aptOrSuite?: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
}

// ===== BOOKING SUMMARY =====

export interface BookingSummary {
  accommodationId: string;
  accommodationTitle: string;
  rating?: AccommodationRating;

  // Dates
  checkIn: string;
  checkOut: string;
  nights: number;

  // Guests
  guests: BookingGuests;
  units: number;

  // Price breakdown
  breakdown: BookingPriceBreakdown;

  // Discounts
  discountApplied?: {
    label: string;
    percentage: number;
    amount: number;
  };
  couponDiscount?: {
    code: string;
    amount: number;
  };

  total: number;
  currency: Currency;
}

export interface BookingPriceBreakdown {
  pricePerNight: number;
  nights: number;
  basePrice: number; // pricePerNight * nights
  cautionDeposit?: number;
  serviceCharge?: number;
  vat?: number;
}

// ===== FILTERS =====

export interface AccommodationFilters {
  // Destination & dates
  destination?: string;
  dateFrom?: string;
  dateTo?: string;
  numberOfTravelers?: number;

  // Type
  types?: AccommodationType[];

  // Price
  priceRange?: {
    min: number;
    max: number;
  };

  // Amenities
  amenities?: string[];

  // Accessibility
  accessibilityOptions?: AccessibilityOption[];

  // Host language
  hostLanguages?: string[];

  // Booking options
  bookingOptions?: BookingOption[];

  // Ratings
  ratingsAndReviews?: RatingFilter[];

  // Sorting
  sortBy?: SortOption;
}

export type AccessibilityOption =
  | "roll_in_shower"
  | "stair_free_entrance"
  | "accessible_bathrooms"
  | "wheelchair_accessible_parking";

export type BookingOption =
  | "adults_only"
  | "party_friendly"
  | "family_friendly"
  | "children_friendly"
  | "business_friendly";

export type RatingFilter =
  | "guest_favourite"
  | "star_rating"
  | "recommendations";

export type SortOption =
  | "guest_favourite"
  | "price_low_to_high"
  | "price_high_to_low"
  | "rating"
  | "newest";

// ===== SAVED PAYMENT METHODS =====

export interface SavedCard {
  id: string;
  type: "visa" | "mastercard" | "verve" | "amex";
  last4: string;
  expiryMonth: string;
  expiryYear: string;
  isDefault?: boolean;
}

// ===== LISTING CARD (for search results) =====

export interface AccommodationListingCard {
  id: string;
  slug: string;
  title: string;
  type: AccommodationType;
  location: {
    city?: string;
    state?: string;
  };
  host: {
    name: string;
    isVerified: boolean;
  };
  coverImage: string;
  pricing: {
    pricePerNight: number;
    originalPrice?: number; // if discounted
    currency: Currency;
    discount?: PricingDiscount;
  };
  rating: AccommodationRating;
  features: AccommodationFeature[];
  listingTier: ListingTier;
  isAvailable: boolean;
}

// ===== PAYMENT PAGE PROPS =====

export interface BannerProps {
  bannerText: string;
}

export interface BookingDetailsProps {
  title: string;
  unitsAvailable: number;
  unitsBooked: number;
  slug: string;
  rating: number;
  reviewCount: number;
  startDate: string;
  endDate: string;
  guests: {
    adults: number;
    children: number;
    infant: number;
  };
  pricePerNight: number;
  nightCount: number;
  cautionDeposit: number;
  serviceCharge: number;
  vat: number;
}

export interface PaymentMethodsProps {
  onSubmit?: (data: import("./schemas").PaymentFormData) => void;
}

export interface PaymentOptionsProps {
  totalPrice: number;
  offersReservation: boolean;
}

export interface PaymentResultProps {
  status: "success" | "error";
  amount: number;
  refNumber: string;
  vendorName: string;
  paymentMethod: string;
  paymentTime: string;
  sender: string;
  onGetPdfReceipt?: () => void;
  onDone?: () => void;
  onRetry?: () => void;
}

export interface TravelerInfoProps {
  onSubmit?: (data: import("./schemas").TravelerInfoFormData) => void;
}

// ===== ACCOMMODATION LISTING CARD =====

export interface AccommodationListingCardProps {
  accommodation: AccommodationListingCard;
  className?: string;
}

// ===== ACCOMMODATION LAYOUT =====

import type { PropsWithChildren } from "react";

export type AccommodationLayoutProps = Readonly<PropsWithChildren>;
