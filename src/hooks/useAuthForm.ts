"use client";

import { useForm, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ZodSchema } from "zod";
import type { AuthFormControl } from "@/types/forms";

export function useAuthForm<T extends Record<string, unknown>>({
  schema,
  defaultValues,
  formControls,
}: {
  schema: ZodSchema<T>;
  defaultValues: T;
  formControls?: AuthFormControl<T>[];
}) {
  const methods = useForm<T>({
    resolver: zodResolver(schema as never),
    defaultValues: defaultValues as never,
  });

  const handleSubmit = methods.handleSubmit;

  return { methods: methods as UseFormReturn<T>, formControls, handleSubmit };
}
