"use client";
import { Input } from "@/components/ui/Input";
import RegionSection from "@/components/Pages/Traveller/Cities/RegionSection";
import regions from "@/data/regions";
import QRCodeSection from "@/components/Pages/Traveller/Homepage/Common/QRCodeSection";
import "swiper/css";
import "swiper/css/navigation";
import Header from "@/components/Layout/Header/Header";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
import SearchButton from "@/components/Search/SearchButton";
import { ChatIcon } from "@/assets/svgImages";
import Footer from "@/components/Layout/Footer/Footer";


function CountryCities() {
    const southRegions = regions.filter((r) => !r.title.toLowerCase().startsWith("north"));
    const northRegions = regions.filter((r) => r.title.toLowerCase().startsWith("north"));
    return (
        <>
            <Header />
            <main className="mb-50">
                <section className="bg-white mt-6 mb-10 px-4 md:px-8">
                    <div className="container mb-3 mt-10 md:ml-20 md:px-8">
                        <PageBreadcrumb items={[{ label: "Cities" }]} />
                    </div>

                    <div className="mb-4 w-full flex flex-col gap-4 md:flex-row md:items-center md:justify-center">
                        <div className="flex w-full md:max-w-[700px] items-center gap-3">
                            <Input
                                placeholder="Enter City"
                                className="border-gray-300 md:w-[537px]"
                            />
                            <SearchButton
                                className="bg-primary-blue-500 hover:bg-primary-yellow-500 duration-250 h-14 md:w-[209px]"
                                size="medium"
                            />
                        </div>
                    </div>
                </section>

                {/* Scrollable content area */}
                <section className="flex-1 space-y-20">
                    {southRegions.map((region) => (
                        <RegionSection key={region.title} region={region} />
                    ))}
                </section>


                <QRCodeSection
                    heading={"The easiest way to explore? Scan the code & download the App"}
                    bodyText={
                        "Our app unlocks travel deals that let you explore more while managing your trips on the go"
                    }
                />

                <section className="flex-1 space-y-20">
                    {northRegions.map((region) => (
                        <RegionSection key={region.title} region={region} />
                    ))}
                </section>

                <ChatIcon className="fixed right-10 z-199 bottom-10" />
            </main>

            <Footer />
        </>
    );
}

export default CountryCities;