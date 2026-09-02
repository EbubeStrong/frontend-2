"use client";

import { User, LogOut, MessageSquare, Wallet, ChevronDown } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { Avatar, AvatarFallback } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { SCREENS } from "@/constants/screens";
import { CheckedIcon } from "@/assets/svgIcons";
import { SignOutAvatar } from "@/assets/svgImages";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useLogout } from "@/hooks/useLogout";
// import { VerifiedLogoIcon } from "../../../../public/assets/icons";


function UserProfileNavigation() {
    const { isLoggedIn, user, userRole, TierBadge, isGoogleAuth, GenderAvatar } = useUserProfile();
    const { logout } = useLogout();

    const handleLogout = () => {
        logout();
    };
    return (
        <>
            {isLoggedIn ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="tiny" className="flex items-center gap-3 px-1 py-1 rounded-md hover:bg-muted/10 transition-colors min-w-fit h-auto">
                            <Avatar className="h-10 w-10 shrink-0 overflow-hidden">
                                <AvatarFallback className="bg-transparent p-0 flex items-center justify-center [&>img]:w-full [&>img]:h-full">
                                   {isGoogleAuth ? <TierBadge /> : <GenderAvatar />}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col items-start gap-0.5 flex-1">
                                <div className="flex items-center gap-2 w-full">
                                    <span className="text-primary-blue-500 font-extrabold text-base font-manrope">
                                        {user?.name}
                                    </span>
                                    <CheckedIcon />
                                </div>
                                <span className="text-primary-yellow-500 font-normal text-sm font-manrope">{userRole}</span>
                            </div>
                            <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" sideOffset={12} className="w-64 z-1000 rounded-[8px] ">
                        <DropdownMenuLabel className="flex items-center rounded-3xl gap-3 py-2">
                            <Avatar className="h-10 w-10 overflow-hidden">
                                <AvatarFallback className="bg-transparent p-0 flex items-center justify-center [&>img]:w-full [&>img]:h-full">
                                   {isGoogleAuth ? <TierBadge /> : <GenderAvatar />}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col gap-1">
                                <span className="text-primary-blue-500 font-extrabold text-base font-manrope">{user?.name ?? "Explorer"}</span>
                                <span className="text-xs text-muted-foreground">{userRole}</span>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="flex cursor-pointer items-center gap-2" asChild>
                                <Link href={SCREENS.Profile} className="flex items-center gap-2 w-full">
                                <User className="w-4 h-4" />
                                <span>Profile</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="flex items-center gap-2" asChild>
                            <Link href={SCREENS.NotificationsMessages} className="flex items-center gap-2 w-full">
                                <MessageSquare className="w-4 h-4" />
                                <span>Messages</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="flex items-center gap-2" asChild>
                            <Link href={SCREENS.Wallet} className="flex items-center gap-2 w-full">
                                <Wallet className="w-4 h-4" />
                                <span>Wallet</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="flex items-center gap-2 text-red-500" onClick={handleLogout}>
                            <LogOut className="w-4 h-4" />
                            Log out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                // <div className="flex items-center space-x-4">
                    <Link href={SCREENS.SignIn} className="flex w-full items-center justify-end space-x-5">
                        <span className="text-[#0e2f3c] font-medium font-manrope whitespace-nowrap">Sign In</span>
                              <SignOutAvatar />
                    </Link>
                // </div>
            )}
        </>
    );
}

export default UserProfileNavigation;