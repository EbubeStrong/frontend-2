import { z } from "zod";

// Sign In
export const signInFormSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

// Sign Up (email flow)
export const signUpFormSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

// Input Password
export const InputPasswordFormSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Password Update
export const PasswordUpdateFormSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z
    .string()
    .min(6, "Confirm Password must be at least 6 characters"),
});

// Forgot Password
export const ForgotPasswordFormSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

// Complete Sign Up (full profile)
export const completeSignUpFormSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    gender: z.enum(["male", "female", "other"], "Please select a gender").optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.gender !== undefined, {
    message: "Please select a gender",
    path: ["gender"],
  });
