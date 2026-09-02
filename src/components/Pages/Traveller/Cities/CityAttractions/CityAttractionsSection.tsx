"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import AttractionCard from "./CityAttractionCard";
import { Tabs } from "@/components/ui/Tabs";
import { cn } from "@/lib/utils";
import type { CityAttractionsSectionProps } from "@/types/cities";
import { Button } from "@/components/ui/Button";
import { attractions } from "@/data/cities";

const AttractionMap = dynamic(() => import("./CityAttractionMap"), { ssr: false });

export default function CityAttractionsSection({
  heading,
  subheading,
  initialAttractionId,
  className,
}: Omit<CityAttractionsSectionProps, "attractions">) {
  const initialActiveAttractionId = initialAttractionId ?? attractions?.[0]?.id;
  const [activeAttractionId, setActiveAttractionId] = useState<string | undefined>(initialActiveAttractionId);

  const activeAttractionItem = useMemo(() => {
    if (!attractions?.length) return null;
    return attractions.find((attractionItem) => attractionItem.id === activeAttractionId) ?? attractions[0];
  }, [activeAttractionId, attractions]);

  if (!attractions?.length || !activeAttractionItem) return null;

  return (
    <div className={cn("px-4 md:px-8", className)}>
      <div className="container mx-auto">
        <div className="text-center">
          <h2
            className="text-[32px] font-bold tracking-[-1px] text-primary-blue-500 md:text-[40px] font-bricolage-grotesque"
          >
            {heading}
          </h2>
          {subheading ? (
            <p className="mt-2 text-[14px] text-grey-2 md:text-[16px] font-manrope">
              {subheading}
            </p>
          ) : null}
        </div>

        <Tabs value={activeAttractionItem.id} onValueChange={(value) => setActiveAttractionId(value)} className="mt-7">
          <div className="overflow-x-auto no-scrollbar">
            <div className="mx-auto flex w-max items-center gap-1  whitespace-nowrap px-1">
              {attractions.map((attractionItem) => {
                const isSelected = attractionItem.id === activeAttractionItem.id;

                return (
                  <div key={attractionItem.id} className="flex flex-col items-start">
                    <Button
                    variant="link"
                      onClick={() => setActiveAttractionId(attractionItem.id)}
                      className={cn(
                        "relative pb-1 text-[14px] font-bold transition-colors md:text-[16px]",
                        isSelected ? "text-primary-blue-500" : "text-gray-500/90 hover:opacity-90",
                      )}
                      style={{ fontFamily: "Manrope", width: "30%" }}
                    >
                      {attractionItem.navigationLabel}
                    </Button>

                    <div
                      className={cn(
                        "h-1 w-full rounded-full transition-all",
                        isSelected ? "bg-primary-yellow-500" : "bg-transparent",
                      )}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </Tabs>

        <div className="mt-3 flex flex-col justify-between gap-3 lg:flex lg:flex-row lg:gap-5">
          <AttractionCard attraction={activeAttractionItem} />

          <div className="w-full max-w-[600px] overflow-hidden rounded-2xl">
            <AttractionMap
              centerCoordinates={{
                latitude: activeAttractionItem.location.latitude,
                longitude: activeAttractionItem.location.longitude,
              }}
              zoom={activeAttractionItem.location.zoom ?? 13}
              label={activeAttractionItem.title}
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
