import React from "react";
import Image from "next/image";
import homeIcon from "@/public/svgImages/home.svg";
import bedIcon from "@/public/svgIcons/BedIcon.svg";
import planeIcon from "@/public/svgIcons/PlaneIcon.svg";
import bundleSmallIcon from "@/public/svgIcons/BundleSmallIcon.svg";
import SectionHeading from "@/components/ui/SectionHeading";
import type { RouteCardProps } from "@/types/home";
import SwiperCarousel from "@/components/ui/SwiperCarousel";
import { placeholderRoutes } from "@/data/routes";
import { useSession } from "next-auth/react";

const RouteCard: React.FC<RouteCardProps> = ({
  type,
  title,
  subtitle,
  startDate,
  endDate,
  numberOfTravellers,
  details,
  icon,
}) => {
  const getTypeColor = () => {
    switch (type) {
      case "accommodation":
        return "border-l-primary-yellow-500";
      case "flight":
        return "border-l-[#22C55E]";
      case "bundle":
        return "border-l-secondary-brown-500";
      default:
        return "border-l-primary-yellow-500";
    }
  };

  const getIcon = () => {
    if (icon) return icon;
    switch (type) {
      case "accommodation":
        return bedIcon;
      case "flight":
        return planeIcon;
      case "bundle":
        return bundleSmallIcon;
      default:
        return homeIcon;
    }
  };

  const routeCardIconSource = getIcon();

  return (
    <div
      className={`w-full bg-[#F2F2F2] rounded-2xl ${getTypeColor()} p-4 min-w-[200px] h-full flex items-start gap-3.25`}
    >
      {/* card icon */}
      {routeCardIconSource && (
        <Image src={routeCardIconSource} width={64} height={64} alt="" aria-hidden="true" />
      )}
      {/* card details */}
      <div className="flex flex-col w-full text-[#333] gap-2">
        {/* main details and dates */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase text-[#4F4F4F] bg-white rounded-full px-2 py-0.5">{type}</span>
          </div>
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="text-sm">{subtitle}</p>
        </div>

        {/* date and travellers */}
        <div className="flex items-center gap-2 text-xs text-[#4F4F4F]">
          <span>{startDate} - {endDate}</span>
          <span>•</span>
          <span>{numberOfTravellers}</span>
        </div>

        {/* details and buttons */}
        <div className="flex items-center justify-between mt-2">
          <p>{details}</p>
        </div>
      </div>
    </div>
  );
};

const SavedRoutesSection: React.FC = () => {
  const { status } = useSession();

  if (status !== "authenticated") {
    return null;
  }

  return (
    <div className="w-full pt-10 deals-section">
      <div className="px-4 md:px-12.5 lg:px-15">
        <SectionHeading
          title="Don't let these go away"
          description="These routes you checked out are dope! Let's see if we can still make them happen"
        />
        <div className="saved-routes-section overflow-visible">
          <SwiperCarousel
            items={placeholderRoutes}
            spaceBetween={16}
            className="w-full saved-routes-swiper overflow-visible"
            slideClassName="w-[220px]! md:w-[520px]!"
            renderItem={(route) => <RouteCard {...route} />}
          />
        </div>
      </div>
    </div>
  );
};

export default SavedRoutesSection;
