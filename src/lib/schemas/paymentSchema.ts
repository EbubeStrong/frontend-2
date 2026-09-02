import { z } from "zod";

// ===== PAYMENT FORM SCHEMA (card details + billing address) =====

export const paymentFormSchema = z.object({
  // Card details
  nameOnCard: z.string().min(1, "Name on card is required"),
  cardNumber: z
    .string()
    .min(1, "Card number is required")
    .regex(
      /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/,
      "Enter a valid 16-digit card number",
    ),
  expiryMonth: z.string().min(1, "Month is required"),
  expiryYear: z.string().min(1, "Year is required"),
  cvv: z
    .string()
    .min(1, "CVV is required")
    .regex(/^\d{3,4}$/, "CVV must be 3 or 4 digits"),
  saveForFuture: z.boolean(),

  // Billing address
  streetAddress: z.string().min(1, "Street address is required"),
  aptOrSuite: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  postcode: z.string().min(1, "Postcode is required"),
  country: z.string().min(1, "Country is required"),
});

// ===== TRAVELER INFO SCHEMA =====

export const travelerInfoSchema = z.object({
  name: z.string().min(1, "Traveler name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  phoneCountryCode: z.string().min(1, "Country code is required"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d{7,15}$/, "Enter a valid phone number"),
  receiveTextMessages: z.boolean(),
});
