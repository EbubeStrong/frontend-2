import type { AssetComponent } from "./assets";

export type City = {
  name: string;
  slug: string;
  tagName: string;
  image: AssetComponent;
  description?: string;
};

export type CityAttractionImage = {
  image: AssetComponent;
  alt: string;
};

export type CityAttractionCallToAction = {
  label: string;
  href: string;
};

export type CityAttractionCardData = {
  title: string;
  description: string;
  images: CityAttractionImage[];
  callToAction?: CityAttractionCallToAction;
};

export type CityAttractionLocation = {
  latitude: number;
  longitude: number;
  zoom?: number;
};

export type CityAttractionItem = CityAttractionCardData & {
  id: string;
  navigationLabel: string;
  location: CityAttractionLocation;
};

export type CityAttractionMapProps = {
  centerCoordinates: CityAttractionLocation;
  zoom?: number;
  label?: string;
  className?: string;
};

export type MapCoordinates = {
  latitude: number;
  longitude: number;
};

export type LeafletCoordinates = {
  lat: number;
  lng: number;
};

export type AttractionMapProps = {
  centerCoordinates: MapCoordinates;
  zoom?: number;
  label?: string;
  className?: string;
};

export type MapRecenterProps = {
  centerCoordinates: LeafletCoordinates;
  zoom: number;
};

export type Region = {
  title: string;
  cities: City[];
};

export type Regions = Region[];

// ===== CITY PAGE PROPS =====

export type CityPageProps = {
  params: Promise<{
    city: string;
  }>;
};

export type CitySearchFormProps = {
  destinationLabel?: string;
  fromLabel?: string;
  toLabel?: string;
  travelersLabel?: string;
  destinationPlaceholder?: string;
  travelersPlaceholder?: string;
  buttonLabel?: string;
  className?: string;
};

export type RegionSectionProps = {
  region: Region;
};

export interface StateCardProps {
  image: AssetComponent;
  stateName?: string;
  stateHref?: string;
  className?: string;
  labelClassName?: string;
  imageClassName?: string;
  tagName?: string;
}

export type AttractionCardProps = {
  attraction: CityAttractionCardData;
  className?: string;
};

export type CityAttractionsSectionProps = {
  heading: string;
  subheading?: string;
  attractions: CityAttractionItem[];
  initialAttractionId?: string;
  className?: string;
};

// ===== HOTEL SEARCH =====

export interface HotelSearchSectionProps {
  cityName: string;
  citySlug: string;
  className?: string;
}
