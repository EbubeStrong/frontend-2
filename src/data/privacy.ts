import type { TwoFactorType } from "@/types/profile";

export const twoFactorMethodOptions: { value: TwoFactorType; label: string }[] = [
  { value: "pin", label: "Pin" },
  { value: "biometrics", label: "Biometrics" },
];

export const privacyToggleItems: { id: string; label: string }[] = [
  { id: "showMyCountry", label: "Show My Country" },
  { id: "allowCookies", label: "Allow Cookies" },
  { id: "readReceipts", label: "Read Receipts" },
];
