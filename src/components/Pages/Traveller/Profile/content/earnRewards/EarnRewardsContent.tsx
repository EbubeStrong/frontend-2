"use client";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { TRAVEL_TIER_MAP, MOCK_TRAVEL_TIER } from "@/constants/tiers";
import {
  REFERRAL_CODE,
  routeRankProgress,
  routeRankRewards,
} from "@/data/rewards";

function EarnRewardsContent() {
    const [copied, setCopied] = useState(false);

    const RouteRankBadge = TRAVEL_TIER_MAP[MOCK_TRAVEL_TIER];

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(REFERRAL_CODE);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // ignore
        }
    };

    return (
        <section className="px-15 pb-3">
            <div className="sticky top-0 z-10 bg-white">
                <PageBreadcrumb items={[{ label: "Profile" }, { label: "Referrals & Rewards" }]} className="ml-[-13px]" />
            </div>

            <h1 className="font-bricolage-grotesque text-[36px] font-bold text-primary-blue-500 mb-10">Referrals & Rewards</h1>

            <div className="w-full max-w-3xl flex flex-col gap-14 bg-card">
                <div className="w-full max-w-[466px]">
                    <label className="block text-base font-extrabold text-black-100 mb-2 font-manrope">
                        Referral code
                    </label>
                    <div className="flex w-full justify-between items-center gap-16">
                        <Input
                            value={REFERRAL_CODE}
                            readOnly
                            className="max-w-xs h-full border-grey-4 rounded-md p-3 text-base! text-black-100"
                        />
                        <Button
                            size="tiny"
                            onClick={handleCopy}
                            className="text-white px-4 py-3 text-sm font-extrabold bg-primary-blue-500 hover:bg-primary-yellow-500"
                        >
                            {copied ? "Copied" : "Copy"}
                        </Button>
                    </div>
                </div>

                <div>
                    <h3 className="block text-base font-extrabold text-black-100 mb-2 font-manrope text-primary-blue-500">
                        Referral rewards
                    </h3>
                    <p className="text-base text-grey-3 font-manrope">
                        You have no successful referrals yet!
                    </p>
                </div>

                <div>
                    <h4 className="block text-base font-extrabold text-primary-blue-500 font-manrope mb-2">
                        Route rank
                    </h4>

                    <div className="flex items-center gap-7 mb-5">
                        <p className="text-xl font-bold text-primary-yellow-500 font-bricolage-grotesque">
                            {MOCK_TRAVEL_TIER}
                        </p>
                        <RouteRankBadge />
                    </div>

                    <div className="w-full bg-grey-5 rounded h-6 overflow-hidden mb-7">
                        <div className="h-full bg-primary-yellow-500" style={{ width: `${routeRankProgress}%` }} />
                    </div>

                    <div className="block text-base font-extrabold text-primary-blue-500 font-manrope mb-2">
                        Route rank rewards
                    </div>
                    <ul className="text-base text-black-100">
                        {routeRankRewards.map((reward) => (
                            <li key={reward} className="text-base font-normal text-black-100 mb-2">
                                {reward}
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="block text-base font-extrabold text-black-100 mb-2">Coupons</h4>
                    <p className="text-base text-grey-3">No available coupons!</p>
                </div>
            </div>
        </section>
    );
}

export default EarnRewardsContent;