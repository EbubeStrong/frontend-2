"use client";
import { useRef } from "react";
import { useParams } from "next/navigation";
import LoveLetterSection from "./SelectedLoveLetterCountry";
import BlogSection from "../../Homepage/Common/BlogSection";
import ImageCarousel from "./SelectedCountryImageCarousel";
import BundlesAndDealsSection from "../../Homepage/BundlesAndDeal/BundlesAndDealsSection";
import { NigeriaImages } from "@/data/homepage";
import { capitalize } from "@/lib/utils";

const SelectedCountryHomepage: React.FC = () => {
  const { countryName } = useParams<{ countryName: string }>();
  const bundlesSectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToBundles = () => {
    bundlesSectionRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div className="relative w-full bg-white">
      <ImageCarousel
        images={NigeriaImages}
        title={`Go Deeper into ${capitalize(countryName ?? "Nigeria")}'s Beauty`}
        subtitle="Book local hosts, authentic stays, and unforgettable adventures, all in one place."
        onExploreBtnClick={scrollToBundles}
      />

      <div data-hide-header-on-view="true">
        <LoveLetterSection />
      </div>

      <div ref={bundlesSectionRef} className="pt-40">
        <BundlesAndDealsSection showBlogHeader={false} />
      </div>

      <BlogSection />
    </div>
  );
};

export default SelectedCountryHomepage;