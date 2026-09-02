"use client";

import * as mapboxgl from "mapbox-gl/esm";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";
import type { MapboxMapProps } from "@/types/maps";

export default function MapboxMap({
  center,
  zoom = 5,
  markers = [],
  projection = "globe",
  showNavigationControls = true,
  className,
}: MapboxMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      accessToken: process.env.NEXT_PUBLIC_MAPBOX_API_KEY ?? "",
      style: "mapbox://styles/mapbox/standard",
      center: [center.longitude, center.latitude],
      zoom,
      scrollZoom: true,
      projection,
    });

    if (showNavigationControls) {
      map.addControl(new mapboxgl.NavigationControl(), "top-right");
    }

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    mapRef.current.flyTo({
      center: [center.longitude, center.latitude],
      zoom,
      duration: 600,
    });
  }, [center.latitude, center.longitude, zoom]);

  useEffect(() => {
    if (!mapRef.current) return;

    markersRef.current.forEach((existingMarker) => existingMarker.remove());
    markersRef.current = [];

    markers.forEach((markerData) => {
      const popup = markerData.popup
        ? new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<div style="font-weight:700;color:#0E3F3C">${markerData.popup}</div>`,
          )
        : undefined;

      const marker = new mapboxgl.Marker({ color: markerData.color ?? "red" })
        .setLngLat([markerData.longitude, markerData.latitude])
        .setPopup(popup)
        .addTo(mapRef.current!);

      markersRef.current.push(marker);
    });
  }, [markers]);

  return (
    <div className={cn("rounded-2xl overflow-hidden", className)}>
      <div ref={mapContainerRef} className="h-full w-full" />
    </div>
  );
}
