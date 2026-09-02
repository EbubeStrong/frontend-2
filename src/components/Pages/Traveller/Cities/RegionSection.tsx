// "use client"

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import StateCards from "./StateCards";
import type { City, RegionSectionProps } from "@/types/cities";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

export default function RegionSection({ region }: RegionSectionProps) {
  return (
    <section className="overflow-visible">
      <h3 className="text-center text-3xl md:text-4xl font-bricolage-grotesque font-bold text-primary-blue-500">
        {region.title}
      </h3>

      <div className="w-full mt-15 max-w-[1064px] mx-auto deals-section overflow-visible">
        <Swiper
          modules={[Navigation, EffectCoverflow]}
          navigation
          speed={2000}
          slidesPerView={1.0}
          spaceBetween={80}
          className="w-full deals-section-swiper pb-6"
        >
          {region.cities.map((city: City) => {
            const cityHref = `/selected-country/cities/${city.slug}`;
            const CityImage = city.image;

            return (
              <SwiperSlide key={city.slug}>
                <div className="flex w-full h-[520px] relative">
                  {/* LEFT IMAGE */}
                  <div className="relative w-[408px] shrink-0 overflow-hidden">
                    <StateCards
                      image={city.image}
                      stateName={city.name}
                      tagName={city.tagName}
                      stateHref={cityHref}
                      className="h-full"
                      labelClassName="pointer-events-none !bottom-10"
                    />
                  </div>

                  {/* RIGHT CONTENT */}
                  <div className="flex flex-1  justify-center items-center  bg-white">
                    <div className="h-[417px] flex flex-col justify-between w-full max-w-[576px]">
                      <div className="h-full space-y-5">
                        {/* TITLE */}
                        <h2 className="text-2xl md:text-3xl font-bold text-primary-blue-500 font-bricolage-grotesque">
                          {city.name}
                        </h2>

                        {/* DESCRIPTION */}
                        {city.description ? (
                          <p className="text-sm md:text-base leading-6 text-primary-blue-500">
                            {city.description}
                          </p>
                        ) : null}
                      </div>

                      {/* THUMBNAILS */}
                      <div className="mt-6 flex justify-between gap-3">
                        {[0, 1, 2].map((thumbnailIndex) => (
                          <div
                            key={thumbnailIndex}
                            className="relative h-[216px] w-full max-w-[160px] overflow-hidden rounded-md"
                          >
                            <CityImage
                              fill
                              alt={`${city.name}-${thumbnailIndex}`}
                              className="object-cover hover:scale-110 duration-300 "
                            />
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <style jsx>{`
       :global(.deals-section-swiper .swiper-slide) {
  transition: all 2.5s cubic-bezier(0.4, 0, 0.2, 1);
  filter: blur(4px);
  opacity: 0.6;
  height: auto;
  position: relative;
  display: flex;
  align-items: flex-end;
  z-index: 0 !important;
  box-shadow: 0px 0px 12px 0px #0000005C;
  border-radius: 20px;

  /* disable interaction */
  pointer-events: none;
  cursor: default;
}

        :global(.deals-section-swiper .swiper-slide-active) {
          filter: blur(0);
          opacity: 1;
          transform: scale(1.05);
          z-index: 10 !important;

           /* enable interaction only here */
  pointer-events: auto;
        }

        :global(.deals-section-swiper .swiper-wrapper) {
          z-index: 0 !important;
        }

        :global(.deals-section-swiper .swiper-slide .swiper-slide-content) { 
        max-height: 400px; transition: max-height 2.5s cubic-bezier(0.4, 0, 0.2, 1); } 
        
        :global(.deals-section-swiper .swiper-slide-active .swiper-slide-content) { max-height: 420px; transition: max-height 2.5s cubic-bezier(0.4, 0, 0.2, 1); }

        :global(.deals-section-swiper .swiper-button-next) {
          right: -10rem;
        }
        :global(.deals-section-swiper .swiper-button-prev) {
          left: -10rem;
        }
      `}</style>
    </section>
  );
}