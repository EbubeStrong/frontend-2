import type { FilterPanelConfig } from "@/types/filter";

export const accommodationTypeOptions = [
  "Apartment",
  "Bedsitter",
  "Condo",
  "Hotel",
  "Resort",
  "Chalet",
];

export const accommodationAmenitiesOptions = [
  "Swimming Pool",
  "Breakfast",
  "Gym",
  "Car Parking",
  "Wi-fi",
  "Lift & Lifted",
];

export const accommodationAccessibilityOptions = [
  "Roll-in shower",
  "Stair-free entrance",
  "Accessible bathrooms",
  "Wheelchair accessible parking",
  "Accessible bedrooms",
];

export const accommodationHostLanguageOptions = [
  "English",
  "Yoruba",
  "Igbo",
  "Hausa",
  "Any others",
];

export const accommodationBookingOptions = [
  "Adults only",
  "Party friendly",
  "Family friendly",
  "Children friendly",
  "Business friendly",
];

export const accommodationRatingsOptions = [
  "Guest favorite",
  "Star rating",
  "Recommendations",
];

export const accommodationFiltersConfig: FilterPanelConfig = {
  title: "Filter by",
  showActiveChips: false,
  sections: [
    {
      kind: "checkbox",
      id: "accommodation-type",
      title: "Type of Accommodation",
      options: accommodationTypeOptions.map((optionLabel) => ({
        id: optionLabel,
        label: optionLabel,
      })),
      showSeeMore: true,
      dividerAfter: true,
    },
    {
      kind: "priceRange",
      id: "accommodation-price",
      title: "Price",
      minLabel: "₦15,000",
      maxLabel: "₦300,000+",
      minValue: 0,
      maxValue: 100,
      defaultValue: [0, 100],
      dividerAfter: true,
    },
    {
      kind: "checkbox",
      id: "accommodation-amenities",
      title: "Amenities",
      options: accommodationAmenitiesOptions.map((optionLabel) => ({
        id: optionLabel,
        label: optionLabel,
      })),
      showSeeMore: true,
      dividerAfter: true,
    },
    {
      kind: "checkbox",
      id: "accommodation-accessibility",
      title: "Accessibility Options",
      options: accommodationAccessibilityOptions.map((optionLabel) => ({
        id: optionLabel,
        label: optionLabel,
      })),
      showSeeMore: true,
      dividerAfter: true,
    },
    {
      kind: "checkbox",
      id: "accommodation-host-language",
      title: "Host Language Options",
      options: accommodationHostLanguageOptions.map((optionLabel) => ({
        id: optionLabel,
        label: optionLabel,
      })),
      showSeeMore: true,
      dividerAfter: true,
    },
    {
      kind: "checkbox",
      id: "accommodation-booking",
      title: "Booking Options",
      options: accommodationBookingOptions.map((optionLabel) => ({
        id: optionLabel,
        label: optionLabel,
      })),
      showSeeMore: true,
      dividerAfter: true,
    },
    {
      kind: "checkbox",
      id: "accommodation-ratings",
      title: "Ratings & Reviews",
      options: accommodationRatingsOptions.map((optionLabel) => ({
        id: optionLabel,
        label: optionLabel,
      })),
      dividerAfter: false,
    },
  ],
  footer: {
    variant: "clear-apply",
    clearLabel: "Clear all Filters",
    applyLabel: "Apply Filter",
  },
};

export const destinationRoomTypeOptions = [
  { value: "hotel-room", label: "Hotel room" },
  { value: "apartment", label: "Apartment" },
  { value: "duplex", label: "Duplex" },
];

export const destinationPriceValueLabels = [
  { value: 0, label: "₦0" },
  { value: 10, label: "₦20k" },
  { value: 20, label: "₦40k" },
  { value: 30, label: "₦60k" },
  { value: 40, label: "₦80k" },
  { value: 50, label: "₦100k" },
  { value: 60, label: "₦120k" },
  { value: 70, label: "₦140k" },
  { value: 80, label: "₦160k" },
  { value: 90, label: "₦180k" },
  { value: 100, label: "₦200k+" },
];

export const destinationFiltersConfig: FilterPanelConfig = {
  showActiveChips: true,
  sections: [
    {
      kind: "priceRange",
      id: "destination-price",
      title: "Price Range",
      minLabel: "₦0",
      maxLabel: "₦200k+",
      minValue: 0,
      maxValue: 100,
      defaultValue: [0, 70],
      badgeLabel: "Less than 200k",
      presentation: "bubble",
      mode: "range",
      valueLabels: destinationPriceValueLabels,
    },
    {
      kind: "select",
      id: "destination-room-type",
      title: "Room Type",
      placeholder: "Hotel room",
      options: destinationRoomTypeOptions,
      multiple: true,
    },
    {
      kind: "rating",
      id: "destination-rating",
      title: "Guest Rating",
      maxValue: 5,
      defaultValue: 0,
    },
  ],
  footer: {
    variant: "action",
    actionLabel: "Explore listings & filters",
  },
};
