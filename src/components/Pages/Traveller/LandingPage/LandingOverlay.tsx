"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURE_IMAGES } from "@/constants/landing";
import { PlaneButton } from "@/assets/svgIcons";
import type { LandingOverlayProps } from "@/types/landing";

const LEFT_IMAGES = FEATURE_IMAGES.filter((image) => image.id % 2 === 1);
const RIGHT_IMAGES = FEATURE_IMAGES.filter((image) => image.id % 2 === 0);

export default function LandingOverlay({ autoOpen = false, onComplete }: LandingOverlayProps) {
  const [leftIndex, setLeftIndex] = useState(0);
  const [rightIndex, setRightIndex] = useState(0);
  const [isLeftPanelTurn, setIsLeftPanelTurn] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [showWhiteOverlay, setShowWhiteOverlay] = useState(!autoOpen);
  const hasStartedOpening = useRef(false);

  const startOpening = useCallback(() => {
    if (hasStartedOpening.current) return;
    hasStartedOpening.current = true;
    setIsOpening(true);
    // Panels slide away; notify the parent once they've cleared
    setTimeout(() => onComplete?.(), 3000);
  }, [onComplete]);

  // In autoOpen mode, wait for the white entrance overlay to clear, then open
  useEffect(() => {
    if (!autoOpen) return;
    const autoOpenTimeout = setTimeout(startOpening, 250);
    return () => clearTimeout(autoOpenTimeout);
  }, [autoOpen, startOpening]);

  useEffect(() => {
    const imageRotationInterval = setInterval(() => {
      if (isLeftPanelTurn) {
        setLeftIndex((prev) => (prev + 1) % LEFT_IMAGES.length);
      } else {
        setRightIndex((prev) => (prev + 1) % RIGHT_IMAGES.length);
      }
      setIsLeftPanelTurn((prev) => !prev);
    }, 6000);

    return () => clearInterval(imageRotationInterval);
  }, [isLeftPanelTurn]);

  return (
    <>
      {/* White entrance overlay — slides up to reveal the landing */}
      {showWhiteOverlay && (
        <AnimatePresence onExitComplete={() => setShowWhiteOverlay(false)}>
             <motion.div
              key="white-overlay"
              className="fixed inset-0 z-[60] bg-white/25 bg-white"
              initial={{ y: 0 }}
              animate={{ y: "-100%" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
        </AnimatePresence>
      )}  

      {/* Sliding hero panels */}
      <motion.main
        key="landing"
        className="fixed inset-0 z-50 flex h-screen w-full overflow-hidden bg-transparent"
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {/* Left Panel */}
        <motion.div
          className="relative h-full flex-1 overflow-hidden"
          animate={isOpening ? { x: "-300%" } : { x: 0 }}
          transition={{ duration: 5, ease: "easeInOut" }}
        >
          <ScalingHeroPanel feature={LEFT_IMAGES[leftIndex]} />
        </motion.div>

        {/* Right Panel */}
        <motion.div
          className="relative h-full flex-1 overflow-hidden"
          animate={isOpening ? { x: "300%" } : { x: 0 }}
          transition={{ duration: 5, ease: "easeInOut" }}
        >
          <ScalingHeroPanel feature={RIGHT_IMAGES[rightIndex]} />
        </motion.div>

        {/* Bouncing Icon (click mode only, hidden once opening starts) */}
        {!autoOpen && !isOpening && (
          <div className="absolute inset-0 z-50 flex items-center justify-center">
            <motion.div
              onClick={onComplete}
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: 1,
                y: [0, 45, 0, 45, 0, 0],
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
              className="pointer-events-auto  flex cursor-pointer flex-col items-center gap-1"
            >
              <PlaneButton />
            </motion.div>
          </div>
        )}
      </motion.main>
    </>
  );
}

function ScalingHeroPanel({ feature }: { feature: any }) {
  const ImageComponent = feature.Component;
  return (
    <div className="relative h-full w-full">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={feature.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 2.5,
            ease: "easeInOut",
          }}
          className="absolute inset-0 h-full w-full"
        >
          <ImageComponent
            fill
            priority
            alt={feature.alt}
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
