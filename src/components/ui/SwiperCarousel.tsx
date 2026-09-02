"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import type { SwiperCarouselProps } from "@/types/ui";

function SwiperCarousel<T>({
  items,
  className = "w-full overflow-visible",
  slideClassName,
  spaceBetween = 24,
  centeredSlides = false,
  slidesOffsetBefore,
  slidesOffsetAfter,
  renderItem,
}: SwiperCarouselProps<T>) {
  return (
    <Swiper
      modules={[Navigation]}
      navigation
      slidesPerView={"auto"}
      spaceBetween={spaceBetween}
      centeredSlides={centeredSlides}
      slidesOffsetBefore={slidesOffsetBefore}
      slidesOffsetAfter={slidesOffsetAfter}
      className={className}
    >
      {items.map((item, index) => (
        <SwiperSlide key={index} className={slideClassName}>
          {renderItem(item, index)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default SwiperCarousel;
