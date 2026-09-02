// "use client";
import Image from "next/image";
import { notFound } from "next/navigation";

import CitySearchForm from "@/components/Pages/Traveller/Cities/CitySearchForm";
import CityAttractionsSection from "@/components/Pages/Traveller/Cities/CityAttractions/CityAttractionsSection";
import HotelSearchSection from "@/components/Pages/Traveller/Cities/HotelSearchSection";
import { BlogSection, DealsSection, QRCodeSection, ShowingAvailableDates } from "@/components/Pages/Traveller/Homepage/index";
// import PageBreadcrumb from "@/components/Layout/Breadcrumb/PageBreadcrumb";
import SectionHeading from "@/components/ui/SectionHeading";
import { SCREENS } from "@/constants/screens";
// import { eventsPlaceholderCategories } from "@/data/mocks/homepage";
import { getCityBySlug, cities } from "@/data/cities";
// import { ChatIcon } from "@/public/assets/icons";
import { FeatureCategoryList } from "@/components/Pages/Traveller/Homepage/BundlesAndDeal/BundlesAndDealsSection";
import type { CityPageProps } from "@/types/cities";
import Header from "@/components/Layout/Header/Header";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
// import { ChatIcon } from "@/components/Common/asset/icons";
import Footer from "@/components/Layout/Footer/Footer";
import { ChatIcon, CityDealsLogo } from "@/assets/svgImages";
import { CityIcon } from "@/assets/images";
import { RootsNRoutes } from "@/assets/svgIcons";


export async function generateStaticParams() {
  return cities.map((city) => ({
    city: city.slug,
  }));
}

export default async function CityPage({ params }: CityPageProps) {
  const { city } = await params;
  const cityData = getCityBySlug(city);

  if (!cityData) {
    notFound();
  }

  const isHeadingLong = cityData.heading.trim().split(/\s+/).filter(Boolean).length > 4;
  const CityImageComponent = cityData.image;

  return (
    <>
      <Header />
      <main className="pb-5 ">
        <section className="bg-white px-4 md:px-15 pt-4">
          <PageBreadcrumb
            items={[
              { label: "Cities", href: SCREENS.SelectedCountryCities },
              { label: cityData.name },
            ]}
            className="pt-5"
          />

          <div className="relative h-[70vh] rounded-2xl min-h-[619px] w-full overflow-hidden">
            <CityImageComponent
              alt={cityData.name}
              fill
              priority
              className="object-fill"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30" />

            {/* TEXT (bring to front) */}
            <div className="absolute right-25 top-15 z-20">
              <div className="w-full z-10">
                <div className="text-white w-full flex flex-col md:w-[500px] items-end">
                  <p className={`${isHeadingLong ? "text-right" : "text-left"} text-xl md:text-[56px] font-bold font-bricolage w-full`}
                    style={{ fontSize: "Bricolage Grotesque" }}
                  >
                    {cityData.heading}
                  </p>

                  <p className="text-4xl md:text-[56px] font-bold font-bricolage text-primary-yellow-500 mt-2 w-full text-right"
                    style={{ fontSize: "Bricolage Grotesque" }}
                  >
                    {cityData.subheading}
                  </p>
                </div>
              </div>
            </div>

            {/* ICON (send behind text) */}
            <div className={`absolute ${isHeadingLong ? "top-30" : "top-15"} right-85 w-[300px] h-[300px] z-0`}>
              <CityIcon/>
            </div>
          </div>
        </section>

        <section className="mt-15 px-4 md:px-15 mx-auto">
          <h2 className="font-bold text-[40px] flex items-center gap-4 justify-center mb-10 text-orange-500 text-center font-bricolage-grotesque">Flex and Chill in <span className="text-primary-blue-500 font-bricolage-grotesque">{cityData.name}</span> with<span className="font-bricolage-grotesque text-2xl text-primary-blue-500">
           <RootsNRoutes/>
          </span></h2>

          <CitySearchForm />
        </section>

        <section className="px-4 md:px-8 mx-auto">
          <div className="my-12.5 md:my-15 lg:my-18">
            <SectionHeading
              title="Last Minute Deals in Gidi Town"
              description="Exclusive discounts, flash sales, and travel packages — your perfect getaway is just one click away, but hurry… they won't last!"
              buttonText="See all deals"
            />
            {/* ------ deals available from date ------ */}
            <div className="flex flex-col px-4 md:pr-0 md:pl-12.5 lg:pl-15">
              <ShowingAvailableDates
                eventType={"deals"}
                startDate={"Feb.10"}
                endDate={"Feb.16"}
              />

              <div className="mt-4">
                <DealsSection showCityBanner />
              </div>
            </div>
          </div>
        </section>

        <QRCodeSection
          // heading={"The easiest way to explore?\nScan the code & download the App"}
          heading={"The easiest way to explore?\nScan the code & download the App"}
          bodyText={
            "Our app unlocks travel deals that let you explore more while managing your trips on the go"
          }
        />


        <section className="mt-15 mb-20">
          <CityAttractionsSection
            heading="Stay Close to the Sights and Closer to the Vibes"
            subheading={`Your ${cityData.name} base, perfectly placed near the city's beaches, nightlife, and cultural gems.`}
          />
        </section>


        <section className="mb-18">
          <SectionHeading
            title="Explore Naija the Lasgidi way"
            description={`Explore ${cityData.name} festivals, tours, nightlife and hidden gems that bring ${cityData.name}  to life`}
            buttonText="Explore all listings"
          />

          <div className="flex flex-col px-4 lg:px-15">
            <ShowingAvailableDates
              eventType={"events"}
              startDate={"Feb.10"}
              endDate={"Feb.16"}
            />
          </div>
          {/* ------ events categories ------ */}
          <FeatureCategoryList categoryType="events" />
        </section>

        <section className="my-15">
          <HotelSearchSection
            cityName={cityData.name}
            citySlug={cityData.slug}
          />
        </section>

        <section className="mx-auto container h-[144px] rounded-2xl mb-10 bg-primary-blue-500 ">
          <div className="h-full w-full flex gap-3 items-center pt42 px-20">
            <div>
              {/* <Image
                src="/assets/svg-icons/city-deals-logo.svg"
                alt="City Deals Logo"
                width={200}
                height={50}
                className="w-full h-full object-contain"
              /> */}
              <CityDealsLogo/>
            </div>
            <div>
              <h3 className="text-primary-yellow-400 mb-3 font-manrope font-extrabold text-2xl">We’ve got deals for you! Plan your next vacation to {cityData.name}</h3>
              <p className="text-white font-manrope font-extrabold text-[18px]">Bundle up your accommodations & flights and get a whooping 30% discount on your first booking. Let’s go!</p>
            </div>
          </div>
        </section>

        <section>
          <BlogSection />
        </section>

        <ChatIcon className="fixed right-10 z-199 bottom-10" />
      </main>

      <Footer />
    </>
  );
}
