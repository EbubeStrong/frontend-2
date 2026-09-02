import { useEffect } from "react";
import type { RefObject } from "react";

/** Keeps the `--header-height` CSS variable in sync with the header's measured height. */
export function useHeaderHeight(headerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const updateHeaderHeightVar = () => {
      document.documentElement.style.setProperty(
        "--header-height",
        `${headerEl.offsetHeight}px`,
      );
    };

    updateHeaderHeightVar();

    const resizeObserver = new ResizeObserver(() => updateHeaderHeightVar());
    resizeObserver.observe(headerEl);

    return () => resizeObserver.disconnect();
  }, [headerRef]);
}
