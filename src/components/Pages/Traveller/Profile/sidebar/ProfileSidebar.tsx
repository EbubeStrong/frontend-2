"use client";

import { useEffect, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    CalendarDays,
    CreditCard,
    Gift,
    LifeBuoy,
    LogOutIcon,
    PanelLeftCloseIcon,
    PanelLeftOpenIcon,
    Settings as SettingsIcon,
    ShieldCheck,
    UserRound,
} from "lucide-react";
import { SCREENS } from "@/constants/screens";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/components/ui/Sidebar";
import { Button } from "@/components/ui/Button";
import { ScrollArea } from "@/components/ui/scroll-area";
import ProfileAccount from "./ProfileAccount";
import { useLogout } from "@/hooks/useLogout";

const navItems = [
    { label: "Personal Information", href: SCREENS.Profile, icon: UserRound },
    { label: "Payment Methods", href: SCREENS.ProfilePayment, icon: CreditCard },
    { label: "Reservations & Trips", href: SCREENS.ProfileBookings, icon: CalendarDays },
    { label: "Referrals & Rewards", href: SCREENS.ProfileRewards, icon: Gift },
    { label: "Security & Privacy", href: SCREENS.ProfilePrivacy, icon: ShieldCheck },
    { label: "Settings & Preferences", href: SCREENS.Settings, icon: SettingsIcon },
    { label: "Help & Feedback", href: SCREENS.Support, icon: LifeBuoy },
];

function CollapseToggle() {
    const { state, toggleSidebar } = useSidebar();
    const isCollapsed = state === "collapsed";

    return (
        <Button
            variant="secondary"
            size="icon"
            onClick={toggleSidebar}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            style={{ borderRadius: "9999px" }}
            className="text-white! transition-transform duration-300 bg-primary-blue-500 hover:bg-primary-yellow-500 hover:scale-105 active:scale-95"
        >
            {isCollapsed ? (
                <PanelLeftOpenIcon className="size-5" />
            ) : (
                <PanelLeftCloseIcon className="size-5" />
            )}
        </Button>
    );
}

function ProfileSidebar() {
    const pathname = usePathname();
    const { state } = useSidebar();
    const isCollapsed = state === "collapsed";
    const { logout } = useLogout();

    useEffect(() => {
        if (isCollapsed) return;

        const activeItem = document.querySelector<HTMLElement>(
            '[data-sidebar="menu-button"][data-active="true"]'
        );
        activeItem?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, [pathname, isCollapsed]);

    const menuContent = (
        <SidebarGroup>
            <SidebarGroupContent className="text-primary-blue-500">
                <SidebarMenu className="font-manrope flex flex-col gap-4 pr-4">
                    {navItems.map(({ label, href, icon: Icon }) => {
                        const isActive = pathname === href;
                        return (
                            <SidebarMenuItem key={href}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={isActive}
                                    tooltip={label}
                                    className="h-10 rounded-lg border border-transparent font-manrope text-[18px] font-normal leading-none tracking-normal hover:rounded-lg hover:bg-primary-blue-500! hover:text-white! group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:[&>svg]:size-5! data-[active=true]:bg-primary-yellow-500! data-[active=true]:text-white! data-[active=true]:text-[18px]! data-[active=true]:font-extrabold! data-[active=true]:py-2!"
                                >
                                    <Link href={href}>
                                        <Icon />
                                        <span className="group-data-[collapsible=icon]:hidden">{label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        );
                    })}
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip="Log out"
                            className="h-10 rounded-lg border border-transparent font-manrope text-[18px] font-normal leading-none tracking-normal hover:rounded-lg hover:bg-primary-yellow-500! hover:text-white! group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:[&>svg]:size-5!"
                            onClick={() => logout()}
                        >
                            <LogOutIcon />
                            <span className="group-data-[collapsible=icon]:hidden">Log out</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );

    return (
        <Sidebar
            collapsible="icon"
            className="border-r border-grey-5"
            style={
                {
                    "--sidebar": "var(--white)",
                    "--sidebar-foreground": "var(--primary-blue-500)",
                    "--sidebar-border": "var(--grey-5)",
                    "--sidebar-accent": "var(--grey-5)",
                    "--sidebar-accent-foreground": "var(--primary-blue-500)",
                } as CSSProperties
            }
        >
            <SidebarHeader>
                <div className="py-1 pl-2 pr-1 overflow-visible group-data-[collapsible=icon]:p-1">
                    <div className="ml-auto w-fit group-data-[collapsible=icon]:ml-px">
                        <CollapseToggle />
                    </div>
                    <div className="mt-1 block text-lg font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                        <ProfileAccount />
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent className="h-full min-h-full">
                {isCollapsed ? menuContent : (
                    <ScrollArea className="h-[220px]">
                        {menuContent}
                    </ScrollArea>
                )}
            </SidebarContent>
            <SidebarRail />
        </Sidebar>
    );
}

export default ProfileSidebar;
