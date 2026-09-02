"use client";

import { motion } from "framer-motion";
import React from "react";
import type { AuthFormMotionProps } from "@/types/auth";

export default function AuthFormMotion({ children }: AuthFormMotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
