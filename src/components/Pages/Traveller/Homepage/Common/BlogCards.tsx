import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { BlogCardsProp } from "@/types/home";

const BlogCards: React.FC<BlogCardsProp> = ({
  image: ImageComponent,
  title,
  description,
  ctaText,
  ctaHref,
}) => {
  return (
    <div className="w-85.5 md:w-102 rounded-xl shadow-[0_4px_20px_0_rgba(14,47,60,0.20)]">
      <div className=" relative w-full h-53.5 overflow-hidden rounded-t-xl ">
        <ImageComponent fill alt={title} className="object-cover " />
      </div>

      {/* ------ card title and body ------ */}
      <div className="w-full px-7.5 mt-6 pb-6">
        <p className="text-base md:text-xl font-manrope font-extrabold text-primary-blue-500"
        >
          {title}
        </p>
        <p className="text-sm md:text-base text-[#4F4F4F] font-manrope" 
        >
          {description}
        </p>
        <Button variant="primary" size="normal" className="w-full h-fit mt-6 px-2 py-2.5 md:py-4 font-manrope md:text-lg font-extrabold hover:text-primary-blue-500" 
        >
          <Link href={ctaHref}>{ctaText}</Link>
        </Button>
      </div>
    </div>
  );
};

export default BlogCards;
