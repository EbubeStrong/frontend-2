import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { StateCardProps } from "@/types/cities";

const StateCards: React.FC<StateCardProps> = ({
  image: ImageComponent,
  stateName,
  stateHref,
  className,
  labelClassName,
  imageClassName,
  tagName,
}) => {
  return (
    <Link
      href={stateHref ?? "#"}
      className={cn("relative block w-full h-full cursor-pointer overflow-hidden", className)}
    >
      <ImageComponent
        fill
        alt={stateName ?? "state image"}
        className={cn("h-full hover:scale-105 duration-300 w-full rounded-l-xl object-cover object-top", imageClassName)}
      />
      <div
        className={cn(
          "absolute z-50 bottom-12 w-full h-fit flex items-center justify-center px-2 py-2.5 md:py-4 bg-primary-yellow-500 rounded-none cursor-pointer pointer-events-none font-manrope font-extrabold text-[20px]",
          labelClassName
        )}
      >
        <p className="text-center text-lg md:text-xl font-extrabold text-primary-blue-500 font-manrope">
          {tagName}
        </p>
      </div>
    </Link>
  );
};

export default StateCards;
