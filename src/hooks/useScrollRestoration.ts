import { useEffect } from "react";

const SCROLL_POSITION_KEY = "scroll-position";

export function useScrollRestoration() {
  useEffect(() => {
    // Restore scroll position on mount
    const savedScrollPosition = sessionStorage.getItem(SCROLL_POSITION_KEY);
    if (savedScrollPosition) {
      const position = parseInt(savedScrollPosition, 10);
      window.scrollTo(0, position);
      sessionStorage.removeItem(SCROLL_POSITION_KEY);
    }
  }, []);

  useEffect(() => {
    // Save scroll position before page unload/refresh
    const handleBeforeUnload = () => {
      sessionStorage.setItem(SCROLL_POSITION_KEY, window.scrollY.toString());
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);
}
