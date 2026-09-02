"use client";

import { useEffect, useMemo } from "react";

import MapboxMap from "@/components/ui/MapboxMap";
import { useReverseGeocode } from "@/services/MapService";
import type { CityAttractionMapProps } from "@/types/cities";

export default function AttractionMap({
  centerCoordinates,
  zoom = 5,
  label,
  className,
}: CityAttractionMapProps) {
  const { mutate: reverseGeocode, data: reverseGeocodeData } = useReverseGeocode();

  const resolvedDisplayName = reverseGeocodeData?.response?.data?.displayName;

  useEffect(() => {
    reverseGeocode({
      query: { lat: centerCoordinates.latitude, lon: centerCoordinates.longitude },
    });
  }, [centerCoordinates.latitude, centerCoordinates.longitude, reverseGeocode]);

  const markers = useMemo(
    () => [
      {
        latitude: centerCoordinates.latitude,
        longitude: centerCoordinates.longitude,
        color: "red",
        popup: label || resolvedDisplayName,
      },
    ],
    [centerCoordinates.latitude, centerCoordinates.longitude, label, resolvedDisplayName],
  );

  return (
    <MapboxMap
      center={{
        latitude: centerCoordinates.latitude,
        longitude: centerCoordinates.longitude,
      }}
      zoom={zoom}
      markers={markers}
      className={className}
    />
  );
}
