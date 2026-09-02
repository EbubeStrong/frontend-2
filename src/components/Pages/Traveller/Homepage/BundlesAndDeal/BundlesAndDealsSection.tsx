"use client";
import HomeSearch from "../HomeSearch";
import SectionHeading from "@/components/ui/SectionHeading";
import ShowingAvailableDates from "../ShowingAvailableDates";
import DealsSection from "./DealsSection";
import CategoryFeatureCard from "../Common/CategoryFeatureCard";
import QRCodeSection from "../Common/QRCodeSection";
import SavedRoutesSection from "../Common/SavedRoutesSection";
import type { BundlesAndDealsSectionProps, CategoryPlaceholder } from "@/types/home";
import {
  eventsPlaceholderCategories,
  staysPlaceholderCategories,
} from "@/data/homepage";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useMemo, useRef } from "react";

function renderCategoryImages(categories: CategoryPlaceholder[]) {
  return categories.map((category) => ({
    ...category,
    image: React.createElement(category.image as React.ComponentType<{alt: string; sizes: string; className: string}>, {
      alt: category.imageAlt || "",
      sizes: "100vw",
      className: "w-full h-screen object-cover object-center",
    }),
  }));
}

export const FeatureCategoryList = ({
  categoryType = "events",
  useAlternatingReverse = false,
}: {
  categoryType?: "events" | "stays";
  useAlternatingReverse?: boolean;
}) => {
  const listRef = useRef<HTMLDivElement | null>(null);
  const pinnedViewportRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const rawCategories = categoryType === "stays" ? staysPlaceholderCategories : eventsPlaceholderCategories;
  const renderedCategories = useMemo(() => renderCategoryImages(rawCategories), [rawCategories]);

  const assignCardRef = (index: number, element: HTMLDivElement | null) => {
    cardRefs.current[index] = element;
  };

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const categoryListContainer = listRef.current;
      const pinnedSectionViewport = pinnedViewportRef.current;
      const categoryCards = cardRefs.current.filter(
        (card): card is HTMLDivElement => Boolean(card)
      );

      if (!categoryListContainer || !pinnedSectionViewport || categoryCards.length <= 1) return;

      const getScrollDistance = () =>
        (categoryCards.length - 1) * window.innerHeight * 1.6;

      const setContainerHeight = () => {
        gsap.set(categoryListContainer, {
          height: window.innerHeight + getScrollDistance(),
        });
      };

      setContainerHeight();
      ScrollTrigger.addEventListener("refreshInit", setContainerHeight);

      gsap.set(categoryCards, { yPercent: 110 });
      gsap.set(categoryCards[0], { yPercent: 0 });

      categoryCards.forEach((card, index) => {
        gsap.set(card, { zIndex: index + 1 });
      });

      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

      categoryCards.slice(1).forEach((card) => {
        tl.to(card, {
          yPercent: 0,
          duration: 1.4,
        }).to({}, { duration: 0.45 });
      });

      const categoryScrollTrigger = ScrollTrigger.create({
        trigger: categoryListContainer,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        pin: pinnedSectionViewport,
        pinSpacing: false,
        scrub: 2.1,
        anticipatePin: 1,
        animation: tl,
        invalidateOnRefresh: true,
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", setContainerHeight);
        categoryScrollTrigger.kill();
        tl.kill();
      };
    },
    { scope: listRef, dependencies: [renderedCategories.length] }
  );

  return (
    <div ref={listRef} className="relative w-full">
      <div ref={pinnedViewportRef} className="relative h-screen w-full overflow-hidden">
        {renderedCategories.map((category, index) => (
          <div
            ref={(element) => assignCardRef(index, element)}
            key={`${category.title}-${index}`}
            className="absolute inset-0 h-full"
          >
            <CategoryFeatureCard
              title={category.title}
              description={category.description}
              buttonText={category.buttonText}
              buttonHref={category.buttonHref}
              image={category.image}
              reversed={
                useAlternatingReverse ? index % 2 !== 0 : Boolean(category.reversed)
              }
              className="h-full bg-white"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const BundlesAndDealsSection: React.FC<BundlesAndDealsSectionProps> = ({
  showBlogHeader = true,
}) => {
  return (
    <section className="">
      <HomeSearch country={"Naija"} />

      <SavedRoutesSection />

      <div className="my-12.5 md:my-15 lg:my-18">
        <SectionHeading
          title="Bundles made for explorers"
          description="Experience Nigeria with special offers on top-rated hosts, curated tours packages, and exclusive experiences"
          buttonText="View current deals"
        />

        {/* ------ deals available from date ------ */}
        <div className="flex flex-col px-4 md:pr-0 md:pl-12.5 lg:pl-15">
          <ShowingAvailableDates
            eventType={"deals"}
            startDate={"Feb.10"}
            endDate={"Feb.16"}
          />
          <div className="mt-4">
            <DealsSection />
          </div>
        </div>
      </div>

      <SectionHeading
        title="Stay where the stories live"
        description="Book authentic stays that bring you closer to the culture and experience the warmth of true Nigerian hospitality"
        buttonText="Explore all listings"
      />
      <div className="flex flex-col px-4 lg:px-15">
        <ShowingAvailableDates
          eventType={"stays"}
          startDate={"Feb.10"}
          endDate={"Feb.16"}
        />
      </div>

      {/* ------ stays categories ------ */}
      <div className="mb-18 mt-10">
        <FeatureCategoryList
          categoryType="stays"
          useAlternatingReverse
        />
      </div>

      <QRCodeSection
        heading={"The easiest way to explore? Scan the code & download the App"}
        bodyText={
          "Our app unlocks travel deals that let you explore more while managing your trips on the go"
        }
      />
      <SectionHeading
        title="See Naija through local eyes"
        description="Vibe your way through Nigeria's cities and hidden gems, guided by the people who know them best."
        buttonText="Explore all listings"
      />
      {/* ------ events ------ */}
      <div className="mb-18">
        <div className="flex flex-col px-4 lg:px-15">
          <ShowingAvailableDates
            eventType={"events"}
            startDate={"Feb.10"}
            endDate={"Feb.16"}
          />
        </div>
        {/* ------ events categories ------ */}
        <FeatureCategoryList categoryType="events" />
      </div>

      {showBlogHeader && (
        <SectionHeading
          title="The Roots Blog"
          description="Stay updated with Nigeria's rich cultural diversity and popular vacation hot spots"
          buttonText="Explore all listings"
        />
      )}
    </section>
  );
};

export default BundlesAndDealsSection;
