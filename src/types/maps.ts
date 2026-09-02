// ===== SEARCH MAPS =====
export interface SearchMapsQuery {
  q: string;
}

export interface MapLocation {
  lat: number;
  lon: number;
  displayName: string;
  boundingBox: number[];
  placeType: string;
}

export interface SearchMapsApiResponse {
  message: string;
  response: {
    status: boolean;
    code: number;
    reason: string;
    message: string;
    data: MapLocation[];
    timestamp: string;
    requestId: string;
  };
}

export type RequestSearchMaps = rootsnroutes.Request<unknown, SearchMapsQuery, undefined>;

// ===== REVERSE GEOCODING =====
export interface ReverseGeocodeQuery {
  lat: number;
  lon: number;
}

export interface ReverseGeocodeApiResponse {
  message: string;
  response: {
    status: boolean;
    code: number;
    reason: string;
    message: string;
    data: MapLocation;
    timestamp: string;
    requestId: string;
  };
}

export type RequestReverseGeocode = rootsnroutes.Request<unknown, ReverseGeocodeQuery, undefined>;

// ===== POINTS OF INTEREST (POI) =====
export interface POIQuery {
  lat: number;
  lon: number;
  type: string;
  radius: number;
}

export interface POILocation extends MapLocation {
  placeType: string;
}

export interface POIApiResponse {
  message: string;
  response: {
    status: boolean;
    code: number;
    reason: string;
    message: string;
    data: POILocation[];
    timestamp: string;
    requestId: string;
  };
}

export type RequestPOI = rootsnroutes.Request<unknown, POIQuery, undefined>;

// ===== ROUTING =====
export interface Coordinate {
  lat: number;
  lon: number;
}

export interface RoutingRequestBody {
  origin: Coordinate;
  destination: Coordinate;
  profile: "driving" | "walking" | "cycling";
}

export interface RoutingStep {
  instruction: string;
  distanceM: number;
  durationSec: number;
  maneuver: string;
}

export interface RoutingGeometry {
  coordinates: [number, number][];
  type: string;
}

export interface RoutingData {
  distanceKm: number;
  durationMinutes: number;
  geometry: RoutingGeometry;
  steps: RoutingStep[];
}

export interface RoutingApiResponse {
  message: string;
  response: {
    status: boolean;
    code: number;
    reason: string;
    message: string;
    data: RoutingData;
    timestamp: string;
    requestId: string;
  };
}

export type RequestRouting = rootsnroutes.Request<unknown, unknown, RoutingRequestBody> & {
  body: RoutingRequestBody;
};

// ===== MAPBOX MAP =====

export interface MapboxMapMarker {
  latitude: number;
  longitude: number;
  color?: string;
  popup?: string;
}

export interface MapboxMapProps {
  center: { latitude: number; longitude: number };
  zoom?: number;
  markers?: MapboxMapMarker[];
  projection?: "globe" | "mercator";
  showNavigationControls?: boolean;
  className?: string;
  onCenterChange?: (center: { lat: number; lng: number }) => void;
}
