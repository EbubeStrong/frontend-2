import type { Booking } from "@/types/mocks";

// export type { Booking } from "@/types/mocks";

export const mockBookings: Booking[] = [
  {
    id: "rr-1",
    title: "Exec. 1 Bedroom Chalet",
    orderNo: "RR-2234",
    dateRange: "Friday, Feb 14 - Monday, Feb 17",
    nights: 3,
    pricePerNight: "₦60,000.00",
    totalCost: "₦180,000.00",
    address:
      "A2 Daura Road, KM6 Abuja-Kaduna Expressway, Zuma Rock, Niger state, Nigeria.",
    guestName: "Sarah Philips",
    guestId: "RR-2234",
    guestRole: "Business Traveler",
    bookingStatus: "Pending",
    transactionStatus: "Payment in Escrow",
  },
  {
    id: "rr-2",
    title: "Exec. 1 Bedroom Chalet",
    orderNo: "RR-2235",
    dateRange: "Friday, Feb 14 - Monday, Feb 17",
    nights: 3,
    pricePerNight: "₦60,000.00",
    totalCost: "₦180,000.00",
    address:
      "A2 Daura Road, KM6 Abuja-Kaduna Expressway, Zuma Rock, Niger state, Nigeria.",
    guestName: "Sarah Philips",
    guestId: "RR-2234",
    guestRole: "Business Traveler",
    bookingStatus: "Pending",
    transactionStatus: "Payment in Escrow",
  },
  {
    id: "rr-3",
    title: "Exec. 1 Bedroom Chalet",
    orderNo: "RR-2236",
    dateRange: "Friday, Feb 14 - Monday, Feb 17",
    nights: 3,
    pricePerNight: "₦60,000.00",
    totalCost: "₦180,000.00",
    address:
      "A2 Daura Road, KM6 Abuja-Kaduna Expressway, Zuma Rock, Niger state, Nigeria.",
    guestName: "Sarah Philips",
    guestId: "RR-2234",
    guestRole: "Business Traveler",
    bookingStatus: "Rescheduled",
    transactionStatus: "Payment in Escrow",
  },
];
