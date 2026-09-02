import React from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { CategoryFeatureCardProps } from "@/types/home";

const CategoryFeatureCard: React.FC<CategoryFeatureCardProps> = ({
  title,
  description,
  buttonText,
  buttonHref,
  image,
  imageAlt,
  reversed = false,
  className,
}) => {
  return (
    <div
      className={cn(
        "grid h-full min-h-screen grid-rows-[1fr] md:grid-cols-2 md:grid-rows-1 md:gap-0 gap-4 items-stretch",
        reversed && "md:grid-flow-dense",
        className
      )}
    >
      {/* ------ category descriptions ------ */}
      <div
        className={`mx-auto w-full max-w-157 flex items-center font-manrope justify-center gap-6 flex-col ${reversed ? "md:order-2" : ""
          }`}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bricolage-grotesque font-bold text-primary-blue-500 text-center"
        >
          {title}
        </h2>
        <p className="text-sm md:text-base lg:text-xl text-primary-blue-500 text-center">
          {description}
        </p>
        <Button className="bg-secondary-brown-500 text-white text-base font-extrabold font-manrope rounded-lg py-3 md:py-3.5 lg:py-4.25 lg:px-20.5 h-fit">
          <Link
            className="font-extrabold text-[16px]"
            href={buttonHref}>{buttonText}</Link>
        </Button>
      </div>

      {/* ------ image ------ */}
      <div
        className={`relative h-full w-full overflow-hidden ${reversed ? "md:order-1" : ""
          }`}
      >
          {image}
      </div>
    </div>
  );
};

export default CategoryFeatureCard;
