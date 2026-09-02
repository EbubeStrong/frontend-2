"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeState } from "@/types/theme";


export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDarkMode: false,
      toggleTheme: () =>
        set((state) => ({
          isDarkMode: !state.isDarkMode,
        })),
    }),
    {
      name: "theme-storage", // key name in localStorage
    }
  )
);
