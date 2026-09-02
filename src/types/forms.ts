import type { ReactNode } from "react";
import type {
  Path,
  RegisterOptions,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";
import type { infer as ZodInfer } from "zod";

export type FormControlOption = {
  id: string;
  label: string;
};

export type ComponentType = "input" | "password" | "textarea" | "select";

export type FormControl<T extends Record<string, unknown>> = {
  name: keyof T & string;
  label: string;
  type?: string;
  placeholder?: string;
  componentType: ComponentType;
  options?: FormControlOption[];
  renderExtra?: (currentValue: string) => ReactNode;
  rules?: RegisterOptions<T, Path<T>>;
};

export type CommonFormProps<T extends Record<string, unknown>> = {
  formControls: FormControl<T>[];
  onSubmit: SubmitHandler<T>;
  buttonText?: string;
  isBtnDisabled?: boolean;
  methods: UseFormReturn<T>;
  maxHeight?: string;
  className?: string;
};

export type AuthFormControl<T extends Record<string, unknown>> = FormControl<T>;

export type AuthFormProps<T extends Record<string, unknown>> = {
  methods: UseFormReturn<T>;
  formControls: AuthFormControl<T>[];
  onSubmit: (data: T) => Promise<void> | void;
  buttonText?: string;
  isBtnDisabled?: boolean;
  extra?: ReactNode;
  showSocial?: boolean;
};

export type SignInFormData = ZodInfer<
  typeof import("@/lib/schemas/authFormsSchema").signInFormSchema
>;

export type SignUpFormData = ZodInfer<
  typeof import("@/lib/schemas/authFormsSchema").signUpFormSchema
>;

export type InputPasswordFormData = ZodInfer<
  typeof import("@/lib/schemas/authFormsSchema").InputPasswordFormSchema
>;

export type PasswordUpdateFormData = ZodInfer<
  typeof import("@/lib/schemas/authFormsSchema").PasswordUpdateFormSchema
>;

export type ForgotPasswordFormData = ZodInfer<
  typeof import("@/lib/schemas/authFormsSchema").ForgotPasswordFormSchema
>;

export type CompleteSignUpFormData = ZodInfer<
  typeof import("@/lib/schemas/authFormsSchema").completeSignUpFormSchema
>;

export type ChangePasswordFormData = ZodInfer<
  typeof import("@/lib/schemas/settingsFormsSchema").changePasswordFormSchema
>;
