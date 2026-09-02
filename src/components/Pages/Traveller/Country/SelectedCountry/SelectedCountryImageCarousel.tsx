"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  CarouselImage1,
  CarouselImage2,
} from "@/assets/svgImages";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { Button } from "@/components/ui/Button";
import type { ImageCarouselProps } from "@/types/home";

const DEFAULT_IMAGES: ImageCarouselProps["images"] = [
  CarouselImage1,
  CarouselImage2,
];

const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images = DEFAULT_IMAGES,
  title = "Go Deeper into Nigera's Beauty",
  subtitle = "Book local hosts, authentic stays, and unforgettable adventures, all in one place.",
  // ctaButton = DEFAULT_CTA,
  className,
  onExploreBtnClick
}) => {
  if (!images || images.length === 0) return null;

  // const hasCtaHref = Boolean(ctaButton?.href?.trim());

  return (
    <div className={`relative w-full ${className ?? ""}`}>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 6500, disableOnInteraction: false }}
        loop
        pagination={{ clickable: false }}
        className="relative home-hero-swiper"
      >
        {images.map((SlideImage, index) => (
          <SwiperSlide key={index}>
            <SlideImage
              alt="swiper image"
              className="w-full h-screen object-cover"
              priority={index === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      {/* ------ div for title, subtitle and cta wrapper ------ */}
      <div className="absolute pointer-events-auto w-full h-full z-10 top-[-90] flex items-center justify-center">
        <div className="w-full h-full flex flex-col items-center justify-center text-center px-5 md:px-22.5 lg:px-37.75">
          <p className="mb-6 text-white text-2xl md:text-4xl lg:text-[3.5rem] font-bold font-bricolage-grotesque ">
            {title}
          </p>
          <p className="mb-14 text-white text-sm md:text-base lg:text-xl font-manrope"
          >
            {subtitle}
          </p>

          <Button
            variant="default"
            size="small"
            className="pointer-events-auto cursor-pointer h-fit font-manrope text-primary-blue-500 bg-primary-yellow-500 md:text-lg font-extrabold tracking-[0.36px] md:px-4 md:py-3 hover:bg-primary-blue-500 hover:text-white rounded-lg"
            style={{ width: "142px", height: "49px" }}
            // asChild={hasCtaHref}
            onClick={onExploreBtnClick}
          >
            Explore Now
            {/* {hasCtaHref ? (
              <Link href={ctaButton.href}>{ctaButton.label}</Link>
            ) : (
                ctaButton.label
                // {ctaButton}
            )} */}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ImageCarousel;
