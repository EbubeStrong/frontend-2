import client from "@/config/client";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import {
  RequestSearchMaps,
  SearchMapsApiResponse,
  RequestReverseGeocode,
  ReverseGeocodeApiResponse,
  RequestPOI,
  POIApiResponse,
  RequestRouting,
  RoutingApiResponse,
} from "@/types/maps";

// ===== API ENDPOINTS =====
const SEARCH_MAPS_ENDPOINT = "/api/v1/maps/search";
const REVERSE_GEOCODE_ENDPOINT = "/api/v1/maps/reverse";
const POI_ENDPOINT = "/api/v1/maps/poi";
const ROUTING_ENDPOINT = "/api/v1/maps/route";

// ===== SEARCH MAPS HOOK =====
export const useSearchMaps = (): UseMutationResult<
  SearchMapsApiResponse,
  unknown,
  RequestSearchMaps,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: RequestSearchMaps) => {
      const response = await client.get<SearchMapsApiResponse>(
        SEARCH_MAPS_ENDPOINT,
        { params: payload.query }
      );
      return response.data;
    },
  });
};

// ===== REVERSE GEOCODING HOOK =====
export const useReverseGeocode = (): UseMutationResult<
  ReverseGeocodeApiResponse,
  unknown,
  RequestReverseGeocode,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: RequestReverseGeocode) => {
      const response = await client.get<ReverseGeocodeApiResponse>(
        REVERSE_GEOCODE_ENDPOINT,
        { params: payload.query }
      );
      return response.data;
    },
  });
};

// ===== POINTS OF INTEREST HOOK =====
export const usePOI = (): UseMutationResult<
  POIApiResponse,
  unknown,
  RequestPOI,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: RequestPOI) => {
      const response = await client.get<POIApiResponse>(POI_ENDPOINT, {
        params: payload.query,
      });
      return response.data;
    },
  });
};

// ===== ROUTING HOOK =====
export const useRouting = (): UseMutationResult<
  RoutingApiResponse,
  unknown,
  RequestRouting,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: RequestRouting) => {
      const response = await client.post<RoutingApiResponse>(
        ROUTING_ENDPOINT,
        payload.body
      );
      return response.data;
    },
  });
};
