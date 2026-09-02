"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
import SearchInput from "@/components/Search/SearchInput";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { NoBookings } from "@/assets/images";

const BOOKING_TABS = [
    { value: "bookings", label: "Bookings" },
    { value: "reservations", label: "Reservations" },
    { value: "wishlist", label: "Wishlist" },
];

function BookingsContent() {
    const [activeTab, setActiveTab] = useState("bookings");
    const [query, setQuery] = useState("");
    const tabListRef = useRef<HTMLDivElement>(null);
    const indicatorRef = useRef<HTMLSpanElement>(null);

    const moveIndicator = useCallback(() => {
        const list = tabListRef.current;
        const indicator = indicatorRef.current;
        if (!list || !indicator) return;
        const trigger = list.querySelector<HTMLButtonElement>('[data-state="active"]');
        if (!trigger) return;
        indicator.style.width = `${trigger.offsetWidth}px`;
        indicator.style.transform = `translateX(${trigger.offsetLeft}px)`;
    }, []);

    useEffect(() => {
        moveIndicator();
    }, [activeTab, moveIndicator]);

    return (
        <section className="px-15 pb-5">
            <div className="sticky top-0 z-10 bg-white">
                <PageBreadcrumb items={[{ label: "Profile" }, { label: "Reservations & Trips" }]} className="ml-[-13px]" />
            </div>

            <h1 className="font-bricolage-grotesque text-[36px] font-bold text-primary-blue-500 mb-7">Reservations & Trips</h1>

            <div className="flex items-center gap-7 mb-6 md:w-[650px]">
                <div className="w-full">
                    <SearchInput
                        placeholder="Search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="flex gap-10 mb-5 justify-between"
                        inputClassName="h-12 text-sm"
                        searchButtonProps={{ size: "tiny", className: "h-10 bg-primary-blue-500 hover:bg-primary-yellow-500 text-white" }}
                    />
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
                <TabsList ref={tabListRef} variant="line" className="relative w-[360px] justify-start gap-9 border-b-4 border-grey-5 p-0">
                    {BOOKING_TABS.map((tab) => (
                        <TabsTrigger
                            key={tab.value}
                            value={tab.value}
                            className="flex-1 rounded-none px-0 pb-3 text-[16px] font-normal leading-none tracking-normal text-grey-2 transition-[font-weight,letter-spacing] after:bg-transparent data-[state=active]:font-extrabold data-[state=active]:tracking-[-0.02em] data-[state=active]:text-primary-yellow-500"
                        >
                            {tab.label}
                        </TabsTrigger>
                    ))}
                    <span
                        ref={indicatorRef}
                        aria-hidden="true"
                        className="absolute bottom-[-3px] left-0 h-[3px] bg-primary-yellow-500 transition-transform duration-300 ease-in-out"
                    />
                </TabsList>

                {BOOKING_TABS.map((tab) => (
                    <TabsContent key={tab.value} value={tab.value}>
                        <div className="flex justify-center">
                            <NoBookings className="max-w-full" />
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </section>
    );
}

export default BookingsContent;
