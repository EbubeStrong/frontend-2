"use client";

import { useState, useEffect, useMemo } from "react";

import MapboxMap from "@/components/ui/MapboxMap";
import { DestinationFiltersPanel } from "@/components/Filters";
import { Button } from "@/components/ui/Button";
// import { LocationIcon, SearchIcon } from "@/public/assets/icons";
import { useSearchMaps } from "@/services/MapService";
import { cn } from "@/lib/utils";
import type { HotelSearchSectionProps } from "@/types/cities";
import { LocationPinIcon, SearchIcon } from "@/assets/svgIcons";

const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  lagos: { lat: 6.5244, lng: 3.3792 },
  abuja: { lat: 9.0579, lng: 7.4951 },
  "port-harcourt": { lat: 4.8156, lng: 7.0498 },
  enugu: { lat: 6.4413, lng: 7.4988 },
};

export default function HotelSearchSection({
  cityName,
  citySlug,
  className,
}: HotelSearchSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mapCenter, setMapCenter] = useState(() => {
    return CITY_COORDINATES[citySlug] ?? { lat: 6.5244, lng: 3.3792 };
  });

  const { mutate: searchMaps, data: searchResults } = useSearchMaps();

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    searchMaps({ query: { q: searchQuery } });
  };

  useEffect(() => {
    if (!searchResults?.response?.data?.length) return;
    const firstResult = searchResults.response.data[0];
    if (firstResult) {
      setMapCenter({ lat: firstResult.lat, lng: firstResult.lon });
    }
  }, [searchResults]);

  const markers = useMemo(
    () => [
      {
        latitude: mapCenter.lat,
        longitude: mapCenter.lng,
        color: "#F59E0B",
        popup: cityName,
      },
    ],
    [mapCenter.lat, mapCenter.lng, cityName],
  );

  return (
    <div className={cn("w-full px-4 md:px-8", className)}>
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h2
            className="text-[32px] font-bold tracking-[-1px] text-primary-blue-500 md:text-[40px] font-bricolage-grotesque"
          >
            Compare Hotels in{" "}
            <span className="text-primary-yellow-500">{cityName}</span>
          </h2>
          <p
            className="mt-2 text-[14px] text-grey-2 md:text-[16px] font-manrope"
          >
            Hotels, rooms, reviews &amp; rates compared in one place.
          </p>
        </div>

        <div className="flex items-center gap-3 mb-8 max-w-[800px] mx-auto">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 flex-1">
            <LocationPinIcon className="h-6 w-6 shrink-0 text-primary-yellow-500" />
            <input
              type="text"
              placeholder="Enter city or area"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 text-[14px] outline-none placeholder:text-gray-400 font-manrope"
            />
          </div>
          <Button
            variant="primary"
            className="h-[52px] px-8 rounded-xl text-[16px] font-bold text-white inline-flex items-center gap-2"
            onClick={handleSearch}
          >
            Search
            <SearchIcon className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 h-[500px]">
            <MapboxMap
              center={{ latitude: mapCenter.lat, longitude: mapCenter.lng }}
              zoom={12}
              markers={markers}
              className="h-full w-full"
            />
          </div>

          <div className="w-full lg:w-[391px] shrink-0">
            <DestinationFiltersPanel />
          </div>
        </div>
      </div>
    </div>
  );
}
