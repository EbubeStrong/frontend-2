"use client";

import Link from "next/link";
import { useId, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { AttractionCardProps } from "@/types/cities";

export default function AttractionCard({ attraction, className }: AttractionCardProps) {
  const attractionImages = useMemo(() => attraction.images ?? [], [attraction.images]);

  const shouldShowNavigationControls = attractionImages.length > 1;

  const swiperInstanceId = useId().replace(/[:]/g, "");
  const previousSlideButtonClass = `attraction-swiper-prev-${swiperInstanceId}`;
  const nextSlideButtonClass = `attraction-swiper-next-${swiperInstanceId}`;

  const callToActionHref = attraction.callToAction?.href?.trim();
  const hasCallToActionHref = Boolean(callToActionHref);

  const slides = useMemo(() => {
    return attractionImages.map((attractionImage, slideIndex) => {
      const ImageComponent = attractionImage.image;
      return (
        <SwiperSlide
          key={`${attractionImage.alt}-${slideIndex}`}
          className="relative"
        >
          <ImageComponent
            fill
            alt={attractionImage.alt}
            className="object-fit"
            priority={slideIndex === 0}
          />
        </SwiperSlide>
      );
    });
  }, [attractionImages]);

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-2xl bg-white shadow-[0px_4px_20px_0px_rgba(14,47,60,0.15)]",
        className,
      )}
    >
      <div className="relative h-[350px] w-full">
        <Swiper
          modules={[Navigation]}
          slidesPerView={1}
          loop={attractionImages.length > 1}
          navigation={
            shouldShowNavigationControls
              ? {
                  prevEl: `.${previousSlideButtonClass}`,
                  nextEl: `.${nextSlideButtonClass}`,
                }
              : false
          }
          className="h-full w-full"
        >
          {slides}
        </Swiper>

        {shouldShowNavigationControls ? (
          <>
            <Button
              type="button"
              aria-label="Previous image"
              variant="ghost"
              size="icon"
              className={cn(
                "absolute left-3 top-1/2 z-10 h-10 w-10 -translate-y-1/2 rounded-full bg-grey-2  text-white backdrop-blur-sm hover:bg-primary-blue-500/80 hover:text-white",
                previousSlideButtonClass,
              )}
              style={{ borderRadius: "50%" }}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              type="button"
              aria-label="Next image"
              variant="ghost"
              size="icon"
              className={cn(
                "absolute right-3 top-1/2 z-10 h-10 w-10 -translate-y-1/2 rounded-full bg-grey-2 text-white backdrop-blur-sm hover:bg-primary-blue-500/80 hover:text-white",
                nextSlideButtonClass,
              )}
              style={{ borderRadius: "50%" }}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </>
        ) : null}
      </div>

      <div className="px-6 pb-6 pt-5">
        <h3
          className="text-[20px] font-bold tracking-[-0.4px] text-primary-blue-500 font-bricolage-grotesque"
        >
          {attraction.title}
        </h3>

        <p
          className="mt-2 text-[14px] leading-[1.6] text-black-3 font-manrope"
        >
          {attraction.description}{" "}
          {hasCallToActionHref ? (
            <Link href={callToActionHref!} className="font-bold text-primary-blue-500 underline">
              See more
            </Link>
          ) : null}
        </p>

        <Button
          variant="primary"
          size="small"
          className="mt-5 min-w-[180px] min-h-[52px] text-[16px] font-extrabold tracking-[0.32px] text-white"
          asChild={hasCallToActionHref}
        >
          {hasCallToActionHref ? <Link href={callToActionHref!}>{attraction.callToAction?.label ?? "See listings"}</Link> : (attraction.callToAction?.label ?? "See listings")}
        </Button>
      </div>
    </div>
  );
}
