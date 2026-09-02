"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LandingOverlay from "@/components/Pages/Traveller/LandingPage/LandingOverlay";
import { OPENED_FROM_LANDING_KEY } from "@/constants/landing";

export default function LandingPage() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/select-country");
  }, [router]);

  return (
    <LandingOverlay
      onComplete={() => {
        sessionStorage.setItem(OPENED_FROM_LANDING_KEY, "1");
        router.push("/select-country");
      }}
    />
  );
}
