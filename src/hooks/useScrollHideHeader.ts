import { useEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hides the header while any [data-hide-header-on-view="true"]
 * section is in the viewport, shows it otherwise.
 */
export function useScrollHideHeader(
  headerRef: RefObject<HTMLElement | null>,
  currentPath: string,
) {
  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const shouldAnimate =
      currentPath === "/selected-country" ||
      currentPath.startsWith("/selected-country/");

    if (!shouldAnimate) return;

    gsap.registerPlugin(ScrollTrigger);

    const hideSections = gsap.utils.toArray<HTMLElement>(
      "[data-hide-header-on-view='true']",
    );

    if (hideSections.length === 0) return;

    let headerHidden = false;

    const setHeaderHidden = (hidden: boolean) => {
      if (headerHidden === hidden) return;
      headerHidden = hidden;

      gsap.to(headerEl, {
        y: hidden ? -(headerEl.offsetHeight + 32) : 0,
        autoAlpha: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : "auto",
        duration: hidden ? 1.5 : 1.2,
        ease: hidden ? "power1.inOut" : "power2.out",
        overwrite: true,
      });
    };

    const triggers = hideSections.map((section, i) => {
      const id = `hide-header-${i}`;

      return ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          setHeaderHidden(self.isActive);
        },
        id,
      });
    });

    return () => {
      triggers.forEach((t) => t.kill());
      gsap.set(headerEl, { y: 0, autoAlpha: 1, pointerEvents: "auto" });
    };
  }, [headerRef, currentPath]);
}
