"use client";

import { useEffect, useState } from "react";
import LandingOverlay from "@/components/Pages/Traveller/LandingPage/LandingOverlay";
import SelectCountryPage from "@/components/Pages/Traveller/Country/SelectCountry/SelectCountry";
import { OPENED_FROM_LANDING_KEY } from "@/constants/landing";

export default function SelectCountry() {
  const [showOverlay, setShowOverlay] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(OPENED_FROM_LANDING_KEY) === "1";
  });
  const [marqueeActive, setMarqueeActive] = useState(!showOverlay);

  useEffect(() => {
    sessionStorage.removeItem("openedFromLanding");
  }, []);

  return (
    <>
      <SelectCountryPage
        marqueeActive={marqueeActive}
        marqueeVisible={showOverlay}
      />
      {showOverlay && (
        <LandingOverlay
          autoOpen
          onComplete={() => {
            setShowOverlay(false);
            setMarqueeActive(true);
          }}
        />
      )}
    </>
  );
}
