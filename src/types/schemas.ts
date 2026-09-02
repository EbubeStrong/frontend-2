import { z } from "zod";
import { paymentFormSchema, travelerInfoSchema } from "@/lib/schemas/paymentSchema";

export type PaymentFormData = z.infer<typeof paymentFormSchema>;

export type TravelerInfoFormData = z.infer<typeof travelerInfoSchema>;
