"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import SearchInput from "@/components/Search/SearchInput";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { FAQ_ITEMS } from "@/data/profile";

export default function SupportContent() {
    const [activeTab, setActiveTab] = useState("faqs");
    const [query, setQuery] = useState("");
    const tabListRef = useRef<HTMLDivElement>(null);
    const indicatorRef = useRef<HTMLSpanElement>(null);
    // const [openFaq, setOpenFaq] = useState(0);
    const filteredFaqItems = FAQ_ITEMS.filter((item) =>
        item.question.toLowerCase().includes(query.toLowerCase()),
    );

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
        <section className="px-15 pb-3">
            <div className="sticky top-0 z-10 bg-white">
                <PageBreadcrumb items={[{ label: "Profile" }, { label: "Help & Feedback" }]} className="ml-[-13px]" />
            </div>
            <h1 className="font-bricolage-grotesque text-[36px] font-bold text-primary-blue-500 mb-10">Help & Feedback</h1>

            <>
                <div className="flex items-center gap-7 mb-6 md:w-[650px] mb-10">
                    <div className="w-full">
                        <SearchInput
                            placeholder="Search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="flex gap-10 justify-between "
                            inputClassName="h-12 text-sm"
                            searchButtonProps={{ size: "tiny", className: "h-10 bg-primary-blue-500 hover:bg-primary-yellow-500 text-white" }}
                        />
                    </div>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
                    <TabsList variant="line" ref={tabListRef} className="relative mb-4 w-[512px] justify-start gap-9 border-b-4 border-grey-5 p-0">
                        <TabsTrigger
                            value="faqs"
                            className="flex-1 rounded-none px-0 pb-3 text-[16px] font-normal leading-none tracking-normal text-grey-2 transition-[font-weight,letter-spacing] after:bg-transparent data-[state=active]:font-extrabold data-[state=active]:tracking-[-0.02em] data-[state=active]:text-grey-2 font-manrope data-[state=active]:text-[19px]"
                        >
                            FAQs
                        </TabsTrigger>
                        <TabsTrigger
                            value="contact"
                            className="flex-1 rounded-none px-0 pb-3 text-[16px] font-normal leading-none tracking-normal text-grey-2 transition-[font-weight,letter-spacing] after:bg-transparent data-[state=active]:font-extrabold data-[state=active]:tracking-[-0.02em]  data-[state=active]:text-grey-2 font-manrope data-[state=active]:text-[19px]"
                        >
                            Contact Us
                        </TabsTrigger>
                        <span
                            ref={indicatorRef}
                            aria-hidden="true"
                            className="absolute bottom-[-3px] left-0 h-[3px] bg-primary-yellow-500 transition-transform duration-300 ease-in-out"
                        />
                    </TabsList>

                    <TabsContent value="faqs">
                        <FAQAccordion filteredFaqItems={filteredFaqItems} />
                    </TabsContent>

                    <TabsContent value="contact">
                        <div className="grid gap-6">
                            <div className="rounded-xl border bg-white p-6 shadow-sm">
                                <h3 className="text-lg font-bold mb-2 text-[#0e2f3c]">Email Support</h3>
                                <p className="text-sm text-gray-600 mb-4">
                                    Send us an email and we&apos;ll get back to you within 24 hours.
                                </p>
                                <Button variant="outline" className="rounded-full">
                                    support@rootsnroutes.com
                                </Button>
                            </div>

                            <div className="rounded-xl border bg-white p-6 shadow-sm">
                                <h3 className="text-lg font-bold mb-2 text-[#0e2f3c]">Phone Support</h3>
                                <p className="text-sm text-gray-600 mb-4">
                                    Available Monday - Friday, 9am - 6pm WAT
                                </p>
                                <Button variant="outline" className="rounded-full">
                                    +234 800 123 4567
                                </Button>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </>
        </section>
    );
}


const FAQAccordion = ({ filteredFaqItems }: { filteredFaqItems: { id: string; question: string; answer: string }[] }) => {
    return (
        <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue={filteredFaqItems.length > 0 ? filteredFaqItems[0].id : undefined}
        >
            {filteredFaqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger
                        className="px-4 py-3 border-b
              data-[state=open]:bg-primary-blue-500 data-[state=open]:text-white
              data-[state=closed]:bg-white data-[state=closed]:text-[#0e2f3c] hover:no-underline
            "
                    >
                        <span className="font-extrabold">{item.question}</span>
                    </AccordionTrigger>

                    <AccordionContent className="px-6 py-4 bg-gray-100 text-base text-[#4F4F4F]">
                        {item.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
};
