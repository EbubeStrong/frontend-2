"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import type { DelayedFallbackProps } from "@/types/auth";

export default function DelayedFallback({ children, delay = 500 }: DelayedFallbackProps) {
  const [show, setShow] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!show || !contentRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 0.65, ease: "power2.out" }
    );
  }, [show]);

  return show ? <div ref={contentRef}>{children}</div> : null;
}