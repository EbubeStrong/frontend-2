import React from "react";
import Image from "next/image";
import homeIcon from "@/public/svgImages/home.svg";
import trolleyIcon from "@/public/svgImages/trolley.svg";
import Rating from "@/components/ui/Rating";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { DealCardProps } from "@/types/home";

export type { AccessType } from "@/types/mocks";

const DealCard: React.FC<DealCardProps> = ({ deal, className }) => {
  const { image: ImageComponent, title, city, state, rating, reviewCount, includes, price, oldPrice, currency, accessType, subtitle } = deal;
  const formattedPrice = price.toLocaleString("en-US");
  const formattedOldPrice = typeof oldPrice === "number" ? oldPrice.toLocaleString("en-US") : undefined;

  return (
    <div
      className={cn(
        "w-85.5 md:w-102 rounded-xl border border-gray-200 bg-white h-full box-border hover:ring-primary-yellow-500 hover:ring-4 hover:ring-offset-0 hover:ring-offset-transparent hover:shadow-[0_4px_20px_0_rgba(14,47,60,0.20)]",
        className
      )}
    >
      <div className=" relative w-full h-53.5 overflow-hidden rounded-t-xl">
        <ImageComponent fill alt={title} className="object-cover " />
      </div>
      {/* ------ card title and body ------ */}
      <div className="w-full px-6 mt-4 pb-6 font-manrope"
      >
        {/* ------ card heading ------ */}
        <div className="w-full flex flex-col md:flex-row items-start gap-3 justify-between mb-4">
          {/* ------ title and location ------ */}
          <div>
            {/* ------ title icon and title */}
            <div className="flex items-center gap-2">
              <Image src={homeIcon} width={20} height={20} aria-hidden alt="" />
              <h3 className="font-extrabold text-base text-primary-blue-500">
                {title}
              </h3>
            </div>
            <p className="text-[#4F4F4F] text-sm">{`${city}, ${state} state`}</p>
          </div>
          {/* ------ ratings and review ------ */}
          <div>
            <Rating rating={rating} />
            <Link
              className="md:text-sm text-xs underline decoration-[9.5%] p-0 h-8 text-[#4F4F4F]"
              href={""}
            >
              See all {reviewCount} Reviews
            </Link>
          </div>
        </div>
        {/* ------ card body ------ */}
        <div className="flex flex-col gap-4">
          {/* ------ includes section ------ */}
          <div className="flex flex-col gap-2 items-start">
            <p className="text-primary-blue-500 font-extrabold text-sm">
              Includes:
            </p>
            {/* ------ includes array ------ */}
            <div className="flex flex-col gap-2 items-start">
              {includes.map((offer, index) => {
                const OfferIcon = offer.icon;
                return (
                  <div key={index} className="flex gap-1.75 items-center">
                    <OfferIcon alt="" width={20} height={20} />
                    <p className="text-sm text-primary-blue-500">{offer.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
          {/* ------ access and price section ------ */}
          <div className="w-full flex flex-col md:flex-row md:justify-between md:items-end gap-4">
            <div
              className={`w-fit p-2 text-shadow-none font-extrabold rounded-[7px] ${
                accessType === "General Access"
                  ? "bg-primary-yellow-500 text-primary-blue-500"
                  : "bg-secondary-brown-500 text-white"
              }`}
            >
              {accessType}
            </div>
            {/* ------ pricing and subtitle ------ */}
            <div className="flex flex-col md:items-end">
              {/* ------ pricing ------ */}
              <div className="flex gap-1 items-center">
                <Image src={trolleyIcon} aria-hidden="true" alt="" />
                <p className="font-extrabold text-sm md:text-base text-primary-blue-500">
                  {`${currency}${formattedPrice}`}
                </p>
              </div>
              {formattedOldPrice && (
                <p className="line-through text-[#4F4F4F] text-xs md:text-sm">{`${currency}${formattedOldPrice}`}</p>
              )}
              <p className="text-[#4F4F4F] text-xs md:text-sm text-justify">
                {subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealCard;
