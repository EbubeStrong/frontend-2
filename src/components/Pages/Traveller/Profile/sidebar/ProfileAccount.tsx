"use client"
import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { ProfileCardOne, ProfileCardTwo, ProfileCardThree } from "@/assets/images";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/Avatar";
import { CheckedIcon } from "@/assets/svgIcons";
import { useUserProfile } from "@/hooks/useUserProfile";

const cards = [
    { Card: ProfileCardOne, paginationColor: "#BDBDBD", activePaginationColor: "#101C3D" },
    { Card: ProfileCardTwo, paginationColor: "#BDBDBD", activePaginationColor: "#ffdb64" },
    { Card: ProfileCardThree, paginationColor: "#BDBDBD", activePaginationColor: "#cdfcfa" },
];

function ProfileAccount() {
    const { user, userRole, AvatarComponent } = useUserProfile();

    return (
        <>
            <div className="flex flex-col gap-4">
                <Avatar className="h-10 w-10 shrink-0 overflow-hidden">
                    <AvatarFallback className="bg-transparent p-0 flex items-center justify-center [&>img]:w-full [&>img]:h-full">
                        <AvatarComponent />
                    </AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                        <p className="text-primary-blue-500 font-extrabold font-manrope text-[16px]">
                            {user.name}
                        </p>
                        <CheckedIcon />
                    </div>
                    <span className="text-black-3/80 text-[14px] font-manrope">{user.email}</span>
                    {/* <span className="text-grey-3 text-sm font-manrope">{userRole}</span> */}
                    <span className="text-primary-yellow-500 text-sm font-manrope">{userRole}</span>
                </div>

            </div>
            <ProfileCardSwiper />
        </>
    );
}

export default ProfileAccount;


function ProfileCardSwiper() {
    const swiperRef = useRef<any>(null);
    const paginationRef = useRef<HTMLDivElement>(null);
    const prevRef = useRef<HTMLButtonElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);

    const setActivePaginationColor = (activeIndex: number) => {
        const color = cards[activeIndex]?.activePaginationColor || "#101C3D";
        paginationRef.current?.style.setProperty("--active-bullet-color", color);
    };

    useEffect(() => {
        const swiper = swiperRef.current;
        if (!swiper) return;

        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
        swiper.params.pagination.el = paginationRef.current;
        swiper.navigation.init();
        swiper.navigation.update();
        swiper.pagination.init();
        swiper.pagination.update();
        setActivePaginationColor(swiper.realIndex ?? 0);
    }, []);

    return (
        <div className="flex my-4 flex-col gap-4">
            <div className="overflow-hidden">
                <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={1.5}
                    spaceBetween={12}
                    onSwiper={(swiper) => { swiperRef.current = swiper; }}
                    onSlideChange={(swiper) => { setActivePaginationColor(swiper.realIndex); }}
                    pagination={{
                        clickable: true,
                        el: ".account-swiper-pagination",
                        renderBullet: (index, className) => (
                            `<span class="${className}" style="--bullet-color:${cards[index]?.paginationColor || "#BDBDBD"}"></span>`
                        ),
                    }}
                >
                    {cards.map(({ Card }, index) => (
                        <SwiperSlide key={index}>
                            <Card alt={`Profile card ${index + 1}`} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="flex w-full items-center justify-between gap-3 ">
                <div ref={paginationRef} className="account-swiper-pagination swiper-pagination static w-auto flex gap-3" />
                <div className="flex items-center gap-2">
                    <button
                        ref={prevRef}
                        className="flex h-9 w-9 items-center justify-center items-center rounded-3xl bg-primary-blue-100/30"
                        aria-label="Previous card cursor-pointer"
                    >
                        <ChevronLeft className="h-[30px] w-[30px] text-primary-blue-400" strokeWidth={2} />
                    </button>
                    <button
                        ref={nextRef}
                        className="flex h-9 w-9 items-center justify-center rounded-3xl bg-primary-blue-100/30"
                        aria-label="Next card cursor-pointer"
                    >
                        <ChevronRight className="h-[30px] w-[30px] text-primary-blue-400" strokeWidth={2} />
                    </button>
                </div>
            </div>

            <style jsx global>{`
                .account-swiper-pagination .swiper-pagination-bullet {
                    width: 8px;
                    height: 8px;
                    border-radius: 9999px;
                    margin: 0 !important;
                    opacity: 1;
                    background: var(--bullet-color, #bdbdbd);
                    transition: width 0.2s ease, background-color 0.2s ease;
                }

                .account-swiper-pagination .swiper-pagination-bullet-active {
                    width: 40px;
                    height: 8px;
                    border-radius: 30px;
                    background: var(--active-bullet-color, #101c3d) !important;
                }
            `}</style>
        </div>
    );

}