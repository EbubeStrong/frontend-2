"use client";

import React from "react";
import DealCard from "./DealCard";
import { placeholderDeals } from "@/data/deals";
import SwiperCarousel from "@/components/ui/SwiperCarousel";
import { Button } from "@/components/ui/Button";
import type { DealsSectionProps } from "@/types/home";

const DealsSection: React.FC<DealsSectionProps> = ({ showCityBanner = false }) => {
  return (
    <div className="deals-section overflow-visible">
      
      <SwiperCarousel
        items={placeholderDeals}
        spaceBetween={24}
        className="w-full deals-section-swiper overflow-visible"
        slideClassName="sm:w-[21.275rem]! md:w-104! lg:w-104!"
        renderItem={(deal) => {
          return (
            <DealCard deal={deal} />
          );
        }}
      />

      {showCityBanner ? (
        <div className="mb-6 w-full flex items-center mt-6">
            <p className="text-lg font-bold md:text-[18px] w-full text-secondary-brown-500 font-bricolage-grotesque" 
            >
              Member deals come with exclusive benefits
            </p>
            <Button
              size="small"
              className="w-full max-w-[241px] font-manrope bg-secondary-brown-500 text-white"
            >
              Book Now
            </Button>
        </div>
      ) : null}
    </div>
  );
};

export default DealsSection;
