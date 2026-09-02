"use client";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { useThemeStore } from "@/components/Theme/theme-store";
import { Switch } from "@/components/ui/Switch";

export default function ThemeToggle() {
  const { toggleTheme, isDarkMode } = useThemeStore();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (theme === "dark" && !isDarkMode) {
      useThemeStore.setState({ isDarkMode: true });
    } else if (theme === "light" && isDarkMode) {
      useThemeStore.setState({ isDarkMode: false });
    }
  }, [theme, isDarkMode]);

  const handleToggleTheme = () => {
    toggleTheme();
    setTheme(isDarkMode ? "light" : "dark");
  };

  return (
    <div className="flex items-center gap-4">
      <span className="block text-base font-extrabold text-black-100 mb-2">
        Dark Mode
      </span>
      <Switch
        className="data-[state=checked]:bg-emerald-500"
        checked={isDarkMode}
        onCheckedChange={handleToggleTheme}
      />
      <span className="block text-base font-extrabold text-black-100 mb-2">
        Light Mode
      </span>
    </div>
  );
}
