"use client";

import { Button } from "@/components/ui/Button";
import { NotificationBell } from "@/assets/svgIcons";
import LanguageHeaderSelector from "../Navbar/LanguageSelector";
import UserProfileNavigation from "../Navbar/UserMenu";

export default function HeaderRightSide({ isVerified }: { isVerified: boolean }) {
  return (
    <div className="flex lg:pr-6 space-x-3 items-center justify-between w-full max-w-[552px]">
      <div className="flex justify-between gap-10 items-center">
        <LanguageHeaderSelector />
        <Button
          variant="primary"
          size="tiny"
          className="cursor-pointer bg-primary-blue-500 px-4 py-3 text-base font-semibold text-white hover:bg-primary-blue-500/95"
          style={{ width: "142px", height: "40px", gap: "10px", borderRadius: "0.5rem" }}
        >
          Get the App
        </Button>
      </div>

      <UserProfileNavigation />

      {isVerified ? <NotificationBell className="text-white w-10 h-10" /> : null}
    </div>
  );
}
