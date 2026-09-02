"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Eye, EyeSlash } from "@/assets/svgIcons";
import { cn } from "@/lib/utils";

export function PasswordField({
  id,
  value,
  onChange,
  placeholder,
  className,
  hasError = false,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
  hasError?: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={cn("relative w-full", className)}>
      <Input
        id={id}
        type={showPassword ? "text" : "password"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={hasError}
        className={cn(
          "h-12 rounded-md bg-white pr-12 text-base text-black-2 shadow-none placeholder:text-grey-3",
          hasError
            ? "border-state-error focus-visible:border-state-error focus-visible:ring-state-error/15"
            : "border-grey-4 focus-visible:border-primary-blue-500 focus-visible:ring-primary-blue-500/15"
        )}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={showPassword ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-blue-500 transition-opacity hover:opacity-70"
        onClick={() => setShowPassword((visible) => !visible)}
      >
        {showPassword ? <Eye className="h-5 w-5" fill={true} /> : <EyeSlash className="h-5 w-5" fill={true} />}
      </Button>
    </div>
  );
}
