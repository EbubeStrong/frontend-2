// ===== FORM TYPES =====

export interface FormField {
  id: string;
  label: string;
  type: "text" | "email" | "textarea" | "select" | "number";
  placeholder?: string;
  options?: string[]; 
  value?: string;
}

// ===== RE-EXPORT ALL TYPES =====

export * from "./auth";
export * from "./accommodation";
export * from "./home";
export * from "./maps";
export * from "./profile";
export * from "./constants";
export * from "./mocks";
export * from "./forms";
export * from "./schemas";
export * from "./notifications";
export * from "./cities";
export * from "./filter";
export * from "./ui";
export * from "./theme";
export * from "./assets";
export * from "./axios";
export * from "./providers";
export * from "./landing";
