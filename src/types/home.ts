import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import type { AssetComponent } from "./assets";
import type { DealData } from "./mocks";

export type RouteCardType = "accommodation" | "flight" | "bundle";

export interface RouteCardProps {
  type: RouteCardType;
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string;
  numberOfTravellers: string;
  details: string;
  icon?: string | StaticImageData;
}

export interface BundlesAndDealsSectionProps {
  showBlogHeader?: boolean;
}

export interface DealCardProps {
  deal: DealData;
  className?: string;
}

export interface CategoryFeatureCardProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  image: ReactNode;
  imageAlt?: string;
  reversed?: boolean;
  className?: string;
}

export interface QRCodeSectionProps {
  heading: string;
  bodyText: string;
}

export interface HomeSearchProps {
  country: string;
}

export interface ImageCarouselCtaButton {
  label: string;
  href: string;
}

export interface ImageCarouselProps {
  images: AssetComponent[];
  title: string;
  subtitle?: string;
  ctaButton?: ImageCarouselCtaButton;
  className?: string;
  onExploreBtnClick?: () => void;
}

export interface ShowingAvailableDatesProps {
  eventType: string;
  startDate: string;
  endDate: string;
}

export interface UploadGalleryRequestBody {
  name: string;
  region: string;
  description: string;
  country: string;
  state: string;
  caption: string;
  folder: string;
  homepage: File | Blob;
}

export interface UploadGalleryImage {
  id: string;
  caption: string;
  image_url: string;
  image_url_local: string;
}

export interface UploadGalleryData {
  id: string;
  gallery_id: string;
  name: string;
  region: string;
  description: string;
  country: string;
  state: string;
  gallery: UploadGalleryImage;
}

export interface UploadGalleryResponsePayload {
  status: string;
  code: number;
  reason: string;
  message: string;
  data: UploadGalleryData;
  timestamp: string;
  requestId: string;
}

export interface UploadGalleryApiResponse {
  message: string;
  response: UploadGalleryResponsePayload;
}

export interface LocationCreateRequestBody {
  name: string;
  region: string;
  description: string;
  country: string;
  state: string;
}

export interface LocationCreateData {
  id: string;
  name: string;
  region: string;
  description: string;
  country: string;
  state: string;
}

export interface LocationCreateResponsePayload {
  status: string;
  code: number;
  reason: string;
  message: string;
  data: LocationCreateData;
  timestamp: string;
  requestId: string;
}

export interface LocationCreateApiResponse {
  message: string;
  response: LocationCreateResponsePayload;
}

export interface SearchHomepageQuery {
  q: string;
}

export type RequestSearchHomepage = rootsnroutes.Request<
  null,
  SearchHomepageQuery,
  null
> & {
  query: SearchHomepageQuery;
};

export type RequestSearchHomepageResponse = rootsnroutes.Response<unknown>;

export type RequestLocation = rootsnroutes.Request<
  null,
  null,
  LocationCreateRequestBody
> & {
  body: LocationCreateRequestBody;
};

export type RequestLocationResponse = LocationCreateApiResponse;

export type RequestUploadGallery = rootsnroutes.Request<
  null,
  null,
  UploadGalleryRequestBody
> & {
  body: UploadGalleryRequestBody;
};

export type RequestUploadGalleryResponse = UploadGalleryApiResponse;

// ===== HOMEPAGE COMPONENT PROPS =====

export type HomePageProps = {
  marqueeActive?: boolean;
  marqueeVisible?: boolean;
};

export interface BlogCardsProp {
  image: AssetComponent;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export type DealsSectionProps = {
  showCityBanner?: boolean;
};

export type LoveLetterSectionProps = {
  onLastImageShownChange?: (shown: boolean) => void;
};

export type FeatureCategory = {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  image: ReactNode;
  imageAlt?: string;
  reversed?: boolean;
};

export type CategoryPlaceholder = Pick<
  CategoryFeatureCardProps,
  | "title"
  | "description"
  | "buttonText"
  | "buttonHref"
  | "imageAlt"
  | "reversed"
> & {
  image: AssetComponent;
};