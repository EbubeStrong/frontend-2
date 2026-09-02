"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import type { HeaderProps } from "@/types/ui";
import HeaderLogo from "./headerComponents/HeaderLogo";
import HeaderRightSide from "./headerComponents/HeaderRightSide";
import HeaderNavigation from "./Navbar/NavigationLinks";
import { useHeaderHeight } from "../../../hooks/useHeaderHeight";
import { useScrollHideHeader } from "../../../hooks/useScrollHideHeader";

const HEADER_CLASSNAME =
  "w-full shadow-sm bg-white dark:bg-background sticky top-0 transition-colors h-[124px] z-998 px-15 gap-5 flex items-center justify-between";

export default function Header({ animateOnMount = false, Visible = false }: HeaderProps) {
    const currentPath = usePathname();
    const { data: session } = useSession();
    const headerRef = useRef<HTMLElement | null>(null);

    useHeaderHeight(headerRef);
    useScrollHideHeader(headerRef, currentPath);

    if (!Visible && !currentPath.startsWith("/selected-country")) return null;

    const content = (
        <>
            <div className="flex justify-between w-full">
                <HeaderLogo />
                <HeaderNavigation />
                <HeaderRightSide isVerified={!!session?.user} />
            </div>
        </>
    );

    if (animateOnMount) {
        return (
            <motion.header
                ref={headerRef}
                initial={{ y: -32, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -32, opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={HEADER_CLASSNAME}
            >
                {content}
            </motion.header>
        );
    }

    return (
        <header ref={headerRef} className={HEADER_CLASSNAME}>
            {content}
        </header>
    );
}
