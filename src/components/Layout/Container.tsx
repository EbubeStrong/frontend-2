"use client";
import { cn } from "@/lib/utils";
import type { ContainerProps } from "@/types/ui";

function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("container mx-auto px-4", className)}>
      {children}
    </div>
  )
}

export default Container