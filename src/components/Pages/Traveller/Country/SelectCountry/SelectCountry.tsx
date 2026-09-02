"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/Button";
import { ArrowDown } from "@/assets/svgIcons";
import { DEFAULT_COUNTRY } from "@/constants/landing";
import type { HomePageProps } from "@/types/home";

export default function SelectCountryPage({ marqueeActive = true, marqueeVisible = false }: HomePageProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div className="relative w-full">
      {isPending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111] text-white">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white" />
            <p className="text-sm tracking-[0.3em] text-white/70">LOADING {DEFAULT_COUNTRY.toUpperCase()}</p>
          </div>
        </div>
      )}

      <section className="fixed inset-0 h-svh w-full -z-10">
        <video
          className="absolute top-1/2 left-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/video/nature.mp4" type="video/mp4" />
        </video>

        <div className={`${marqueeActive || marqueeVisible ? "bg-black/65" : "bg-black/40"} absolute inset-0 flex items-center justify-center overflow-hidden`} />

        <div className="absolute inset-0 top-0 flex items-center overflow-hidden">
          <div className="marquee">
            <div className={`marquee__track ${marqueeActive ? "marquee__track--animate" : ""}`}>
              <span className="text-[#E09F3E] font-extrabold lg:text-[96px] font-bricolage">
                FIND YOUR ROUTES TO NEW ADVENTURES&nbsp;
              </span>
              <span className="text-[#E09F3E] font-extrabold lg:text-[96px] font-bricolage">
                FIND YOUR ROUTES TO NEW ADVENTURES&nbsp;
              </span>
              <span className="text-[#E09F3E] font-extrabold lg:text-[96px] font-bricolage">
                FIND YOUR ROUTES TO NEW ADVENTURES&nbsp;
              </span>
              <span className="text-[#E09F3E] font-extrabold lg:text-[96px] font-bricolage">
                FIND YOUR ROUTES TO NEW ADVENTURES&nbsp;
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[5%] flex w-full flex-col items-center justify-center gap-9">
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: 1,
              y: [0, 24, 0, 24, 0, 0],
            }}
            transition={{
              opacity: {
                delay: 1,
                duration: 1,
              },
              y: {
                delay: 1.5,
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 0,
                ease: "easeInOut",
                times: [0, 0.2, 0.4, 0.55, 0.7, 1.5],
              },
            }}
            className="pointer-events-auto flex cursor-pointer flex-col items-center gap-1"
          >
            <ArrowDown />
          </motion.div>

          <Button
            size="medium"
            variant="ghost"
            className="md:h-16! px-3 text-[48px]  hover:bg-transparent! font-extrabold text-white hover:text-primary-yellow-500 hover:scale-135 transition-transform duration-600 font-manrope"
            onClick={() => startTransition(() => router.push(`/selected-country/${DEFAULT_COUNTRY}`))}
            disabled={isPending}
          >
            {DEFAULT_COUNTRY.toUpperCase()}
          </Button>
        </div>
      </section>
    </div>
  );
}






