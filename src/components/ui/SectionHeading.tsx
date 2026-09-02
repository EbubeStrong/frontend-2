import React from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { SectionHeadingProps } from "@/types/ui";

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  description,
  buttonText,
  onButtonClick,
  className,
  titleClassName,
  descriptionClassName,
  buttonClassName,
}) => {
  return (
    <div
      className={cn(
        "mx-auto px-5 md:px-10 pt-6 pb-12.75 flex flex-col items-center justify-center text-primary-blue-500 text-center",
        className
      )}
    >
      <h2
        className={cn(
          "text-2xl md:text-[2.5rem] font-bold font-bricolage-grotesque",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("text-base md:text-xl font-manrope", descriptionClassName)}
        >
          {description}
        </p>
      )}
      {buttonText && (
        <Button
          variant="outline"
          onClick={onButtonClick}
          className={cn(
            "mt-4 md:mt-6 border-2 bg-white border-primary-blue-500 py-2 md:py-3 text-sm md:text-lg font-extrabold md:w-70 h-12 md:h-14 hover:border-none",
            buttonClassName
          )}
          style={{fontFamily: "Manrope", borderRadius: "0.5rem"}}
        >
          {buttonText}
        </Button>
      )}
    </div>
  );
};

export default SectionHeading;
