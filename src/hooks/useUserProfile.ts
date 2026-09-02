import { useSession } from "next-auth/react";
import { TRAVEL_TIER_MAP, MOCK_TRAVEL_TIER, MOCK_GENDER } from "@/constants/tiers";
import { MaleAvatarWhite, FemaleAvatarWhite, DefaultAvatar } from "@/assets/images";
import type { ComponentType } from "react";
import type { ImageAssetProps } from "@/types/assets";

export function useUserProfile() {
    const { data: session, status: sessionStatus } = useSession();

    const isLoggedIn = sessionStatus === "authenticated";
    const user = {
        name: session?.user?.name?.trim() || "Traveler",
        email: session?.user?.email || "",
    };

    const userRole = MOCK_TRAVEL_TIER;
    const TierBadge = TRAVEL_TIER_MAP[userRole];

    const isGoogleAuth = session?.user?.provider === "google";
    const gender = isGoogleAuth ? undefined : MOCK_GENDER;
    const GenderAvatar: ComponentType<ImageAssetProps> =
        gender === "male" ? MaleAvatarWhite : gender === "female" ? FemaleAvatarWhite : DefaultAvatar;

    const AvatarComponent = isGoogleAuth ? TierBadge : GenderAvatar;

    return { isLoggedIn, user, userRole, TierBadge, isGoogleAuth, GenderAvatar, AvatarComponent };
}
