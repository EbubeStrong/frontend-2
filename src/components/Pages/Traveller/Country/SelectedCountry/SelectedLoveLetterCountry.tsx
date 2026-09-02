"use client";

import { Button } from "@/components/ui/Button";
import { SCREENS } from "@/constants/screens";
import { loveLetterContent, featuredStateCards } from "@/data/homepage";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { LoveLetterSectionProps } from "@/types/home";
import { StateCards } from "../../Cities";

const LoveLetterSection = ({ onLastImageShownChange }: LoveLetterSectionProps) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const leftTopRef = useRef<HTMLDivElement | null>(null);
  const rightTopRef = useRef<HTMLDivElement | null>(null);
  const leftBottomRef = useRef<HTMLDivElement | null>(null);
  const rightBottomRef = useRef<HTMLDivElement | null>(null);
  const textContentRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
  gsap.registerPlugin(ScrollTrigger);

  const section = sectionRef.current;

  const panels = [
    leftTopRef.current,
    rightTopRef.current,
    leftBottomRef.current,
    rightBottomRef.current,
  ].filter(Boolean) as HTMLDivElement[];

  const breakpointMatcher = gsap.matchMedia();

  const setupScrollReveal = ({
    scrollDistance,
    enterDur,
  }: {
    scrollDistance: number;
    enterDur: number;
  }) => {
    /*
     * Visual sequence:
     *
     * RIGHT 1 → LEFT 1 → RIGHT 2 → LEFT 2
     */
    const right1 = rightTopRef.current;
    const left1 = leftTopRef.current;
    const right2 = rightBottomRef.current;
    const left2 = leftBottomRef.current;

    if (!right1 || !left1 || !right2 || !left2 || !section) {
      return;
    }

    const startOffset = window.innerHeight;

    gsap.set(panels, {
      y: startOffset,
    });

    /*
     * Text stays untouched throughout the entire
     * image sequence.
     */
    gsap.set(textContentRef.current, {
      y: 0,
      opacity: 1,
    });

    const tl = gsap.timeline({
      defaults: {
        ease: "none",
      },
    });

    /*
     * ============================================================
     * 1. RIGHT IMAGE
     * ============================================================
     *
     * Starts below the viewport/frame and smoothly moves upward.
     */
    tl.to(right1, {
      y: 0,
      duration: enterDur,
      ease: "power2.out",
    });

    /*
     * ============================================================
     * 2. LEFT IMAGE
     * ============================================================
     *
     * Starts when RIGHT 1 is approximately 50% through its movement.
     */
    tl.to(
      left1,
      {
        y: 0,
        duration: enterDur,
        ease: "power2.out",
      },
      `-=${enterDur * 0.5}`
    );

    /*
     * RIGHT 1 continues moving upward and leaves the frame.
     */
    tl.to(
      right1,
      {
        y: -startOffset * 1.5,
        duration: enterDur,
        ease: "power1.inOut",
      },
      "<"
    );

    /*
     * ============================================================
     * 3. RIGHT IMAGE
     * ============================================================
     *
     * Starts when LEFT 1 reaches approximately 50%.
     */
    tl.to(
      right2,
      {
        y: 0,
        duration: enterDur,
        ease: "power2.out",
      },
      `-=${enterDur * 0.5}`
    );

    /*
     * LEFT 1 continues upward and leaves.
     */
    tl.to(
      left1,
      {
        y: -startOffset * 1.5,
        duration: enterDur,
        ease: "power1.inOut",
      },
      "<"
    );

    /*
     * ============================================================
     * 4. FINAL LEFT IMAGE
     * ============================================================
     *
     * Starts when RIGHT 2 reaches approximately 50%.
     */
    tl.to(
      left2,
      {
        y: 0,
        duration: enterDur,
        ease: "power2.out",
      },
      `-=${enterDur * 0.5}`
    );

    /*
     * RIGHT 2 continues upward and leaves.
     */
    tl.to(
      right2,
      {
        y: -startOffset * 1.5,
        duration: enterDur,
        ease: "power1.inOut",
      },
      "<"
    );

    const loveLetterScrollTrigger = ScrollTrigger.create({
      trigger: section,

      start: "top top",

      end: () => `+=${window.innerHeight * scrollDistance}`,

      pin: true,
      pinSpacing: true,

      scrub: 1,

      anticipatePin: 1,
      invalidateOnRefresh: true,

      animation: tl,

      onUpdate: (self) => {
        onLastImageShownChange?.(self.progress >= 0.88);
      },

      onLeaveBack: () => {
        onLastImageShownChange?.(false);
      },
    });

    onLastImageShownChange?.(false);

    return () => {
      loveLetterScrollTrigger.kill();
      tl.kill();
      onLastImageShownChange?.(false);
    };
  };

  breakpointMatcher.add("(max-width: 1023px)", () =>
    setupScrollReveal({
      scrollDistance: 8.0,
      enterDur: 1.8,
    })
  );

  breakpointMatcher.add("(min-width: 1024px)", () =>
    setupScrollReveal({
      scrollDistance: 8.0,
      enterDur: 2.0,
    })
  );

  return () => breakpointMatcher.revert();
}, { scope: sectionRef });

  // CSS initial state — prevents flash before GSAP mounts
  const hiddenStyle = {
  transform: "translateY(100vh)"
} as const;

  return (
    <section
      ref={sectionRef}
      className="w-full max-h-screen mb-[17rem] relative flex items-start justify-center box-border bg-white mt-20"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_560px_1fr] gap-8">

        {/* LEFT */}
        <div className="w-full flex items-center py-6 lg:py-0">
          <div className="relative w-full h-104 md:h-140">
            <div ref={leftTopRef} className="absolute inset-0 will-change-[clip-path,opacity,transform]" style={hiddenStyle}>
              <StateCards
                image={featuredStateCards[0].image}
                stateName={featuredStateCards[0].state}
                stateHref={SCREENS.SelectedCountryCity.replace("[city]", "calabar")}
                tagName={featuredStateCards[0].state}
              />
            </div>

            <div ref={leftBottomRef} className="absolute inset-0 will-change-[clip-path,opacity,transform]" style={hiddenStyle}>
              <StateCards
                image={featuredStateCards[2].image}
                stateName={featuredStateCards[2].state}
                stateHref={SCREENS.SelectedCountryCity.replace("[city]", "abuja")}
                tagName={featuredStateCards[2].state}
              />
            </div>
          </div>
        </div>

        {/* MIDDLE — pinned text */}
        <div
          ref={textContentRef}
          className="w-full flex flex-col items-center justify-center text-primary-blue-500 px-5 py-6 lg:py-0"
        >
          <h2
            className="text-2xl md:text-[40px] font-bold text-center mb-6 font-bricolage-grotesque"
            
          >
            A Love Letter From {loveLetterContent.country}
          </h2>

          {loveLetterContent.paragraphs.map((paragraph, paragraphIndex) => (
            <p
              key={paragraphIndex}
              className="text-center md:text-xl mb-4 w-full max-w-[450px] flex flex-wrap justify-center gap-x-2 gap-y-1 love-text font-manrope"
            >
              {paragraph.split(" ").map((word, wordIndex) => (
                <span key={wordIndex} className="word inline-block">
                  {word}
                </span>
              ))}
            </p>
          ))}

          <p className="luxurious-script text-center">
            {loveLetterContent.country}
          </p>

          <Button
            variant="outline"
            className="mt-6 border-2 border-primary-blue-500 py-2 px-10 rounded-full font-extrabold text-[18px] font-manrope"
            asChild
            style={{width: "280px", height: "56px"}}
          >
            <Link href={SCREENS.SelectedCountryCities}>
              View more cities
            </Link>
          </Button>
        </div>

        {/* RIGHT */}
        <div className="w-full flex items-center py-6 lg:py-0">
          <div className="relative w-full h-104 md:h-140">
            <div ref={rightTopRef} className="absolute inset-0 will-change-[clip-path,opacity,transform]" style={hiddenStyle}>
              <StateCards
                image={featuredStateCards[1].image}
                stateName={featuredStateCards[1].state}
                stateHref={SCREENS.SelectedCountryCity.replace("[city]", "lagos")}
                tagName={featuredStateCards[1].state}
              />
            </div>

            <div ref={rightBottomRef} className="absolute inset-0 will-change-[clip-path,opacity,transform]" style={hiddenStyle}>
              <StateCards
                image={featuredStateCards[3].image}
                stateName={featuredStateCards[3].state}
                stateHref={SCREENS.SelectedCountryCity.replace("[city]", "kaduna")}
                tagName={featuredStateCards[3].state}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LoveLetterSection;
