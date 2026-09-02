"use client";

import { useMemo, useState } from "react";
import { Controller } from "react-hook-form";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
import { PasswordField } from "@/components/common/PasswordField";
import { Button } from "@/components/ui/Button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import ToggleRow from "@/components/ui/ToggleRow";
import { Trash } from "@/assets/svgIcons";
import { useAuthForm } from "@/hooks/useAuthForm";
import { changePasswordFormSchema } from "@/lib/schemas/settingsFormsSchema";
import { privacyToggleItems, twoFactorMethodOptions } from "@/data/privacy";
import type { ChangePasswordFormData } from "@/types/forms";
import type { TwoFactorType } from "@/types/profile";

type PasswordStrengthResult = {
    label: string;
    color: string;
    width: string;
};

function getPasswordStrength(password: string): PasswordStrengthResult {
    if (!password) return { label: "", color: "bg-grey-5", width: "0%" };

    const checks = [
        password.length >= 8,
        /[A-Z]/.test(password),
        /[a-z]/.test(password),
        /\d/.test(password),
        /[^A-Za-z0-9]/.test(password),
    ].filter(Boolean).length;

    if (checks <= 2) return { label: "Weak", color: "bg-state-error", width: "33%" };
    if (checks <= 4) return { label: "Fair", color: "bg-primary-yellow-500", width: "66%" };
    return { label: "Strong", color: "bg-state-success", width: "100%" };
}

function PasswordStrength({ password }: { password: string }) {
    const strength = useMemo(() => getPasswordStrength(password), [password]);

    return (
        <div className="space-y-3 font-manrope text-xs text-grey-3">
            <p className="text-right font-manrope text-[14px]">
                Password must contain at least 8 characters<br />
                with an uppercase character, a numeric character,<br />
                or a lower character and a special character
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-grey-5">
                <div
                    className={`h-full rounded-full transition-all ${strength.color}`}
                    style={{ width: strength.width }}
                />
            </div>
            <p className="font-bold text-black-2">{strength.label}</p>
        </div>
    );
}

function PrivacyContent() {
    const { methods, handleSubmit } = useAuthForm<ChangePasswordFormData>({
        schema: changePasswordFormSchema,
        defaultValues: { newPassword: "", confirmPassword: "" },
    });

    const onSubmit = (data: ChangePasswordFormData) => {
        void data;
        // TODO: wire to the "change password" API once available.
    };

    const newPassword = methods.watch("newPassword");
    const confirmPassword = methods.watch("confirmPassword");
    const confirmError = methods.formState.errors.confirmPassword;

    const hasConfirmedValue = confirmPassword.trim() !== "";
    const passwordsMatch = hasConfirmedValue && newPassword === confirmPassword;
    const showLiveMatch = hasConfirmedValue && passwordsMatch;
    const showLiveMismatch = hasConfirmedValue && !passwordsMatch;
    const isConfirmInvalid = showLiveMismatch || Boolean(confirmError);

    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
    const [twoFactorMethod, setTwoFactorMethod] = useState<TwoFactorType>("pin");
    const [showMyCountry, setShowMyCountry] = useState(true);
    const [allowCookies, setAllowCookies] = useState(true);
    const [readReceipts, setReadReceipts] = useState(true);

    return (
        <section className="px-15 ">
            <div className="sticky top-0 z-10 bg-white">
                <PageBreadcrumb
                    items={[{ label: "Profile" }, { label: "Settings & Preferences" }]}
                    className="ml-[-13px]"
                />
            </div>

            <h1 className="font-bricolage-grotesque text-[36px] font-bold text-primary-blue-500 mb-10">
                Security &amp; Privacy
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 max-w-[920px]">
                <div className="grid gap-x-26 gap-y-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
                    <div className="space-y-10">
                        {/* <Controller
              name="currentPassword"
              control={methods.control}
              render={({ field }) => (
                <div className="space-y-2">
                  <label htmlFor="currentPassword" className="font-manrope text-sm font-bold text-black-2">
                    Current Password
                  </label>
                  <PasswordField
                    id="currentPassword"
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    placeholder=""
                  />
                </div>
              )}
            /> */}

                        <Controller
                            name="newPassword"
                            control={methods.control}
                            render={({ field }) => (
                                <div className="space-y-2">
                                    <label htmlFor="newPassword" className="font-manrope text-sm font-bold text-black-2">
                                        New Password
                                    </label>
                                    <PasswordField
                                        id="newPassword"
                                        value={field.value ?? ""}
                                        onChange={field.onChange}
                                        placeholder=""
                                    />
                                </div>
                            )}
                        />

                        <Controller
                            name="confirmPassword"
                            control={methods.control}
                            render={({ field }) => (
                                <div className="space-y-2">
                                    <label htmlFor="confirmPassword" className="font-manrope text-sm font-bold text-black-2">
                                        Confirm Password
                                    </label>
                                    <PasswordField
                                        id="confirmPassword"
                                        value={field.value ?? ""}
                                        onChange={field.onChange}
                                        placeholder=""
                                        hasError={isConfirmInvalid}
                                    />
                                    {showLiveMismatch && <p className="text-xs font-semibold text-state-error">Passwords don&apos;t match</p>}
                                    {showLiveMatch && <p className="text-xs font-semibold text-state-success">Passwords match</p>}
                                    {!hasConfirmedValue && confirmError?.message && (
                                        <p className="text-xs font-semibold text-state-error">{confirmError.message}</p>
                                    )}
                                </div>
                            )}
                        />
                    </div>

                    <div className="space-y-15">
                        <Controller
                            name="newPassword"
                            control={methods.control}
                            render={({ field }) => <PasswordStrength password={field.value ?? ""} />}
                        />

                        <Button
                            type="submit"
                            size="normal"
                            className="h-12! min-h-0! w-full! min-w-0! rounded-md! bg-primary-blue-500 px-4! py-3! font-manrope text-sm font-extrabold text-white hover:bg-primary-yellow-500"
                        >
                            Change Password
                        </Button>
                    </div>
                </div>
            </form>

            <div className="mt-14 max-w-[742px] space-y-7">
                <ToggleRow
                    label="Enable Two-factor authentication"
                    checked={twoFactorEnabled}
                    onCheckedChange={setTwoFactorEnabled}
                    className="w-full max-w-[335px]"
                />

                <div className="flex items-center justify-between lg:gap-4">
                    <RadioGroup
                        value={twoFactorMethod}
                        onValueChange={(value) => setTwoFactorMethod(value as TwoFactorType)}
                        className="flex items-center justify-between w-full max-w-[360px] gap-8"
                    >
                        {twoFactorMethodOptions.map((option) => (
                            <div key={option.value} className="flex cursor-pointer items-center gap-3 text-black-2">
                                <RadioGroupItem value={option.value} id={`twoFactor-${option.value}`} className="border-grey-3 data-[state=checked]:border-state-success data-[state=checked]:text-state-success" />
                                <label htmlFor={`twoFactor-${option.value}`} className="cursor-pointer font-manrope text-[16px] font-medium text-grey-2">
                                    {option.label}
                                </label>
                            </div>
                        ))}
                    </RadioGroup>

                    <Button
                        size="small"
                        variant="default"
                        className="text-white min-h-0 rounded-[10px] bg-grey-4 px-8 py-3 font-manrope text-[14px] font-bold shadow-none hover:bg-primary-yellow-500"
                    >
                        Save
                    </Button>
                </div>

                <div className="space-y-15 w-full max-w-[200px] pt-2">
                    {privacyToggleItems.map((item) => (
                        <ToggleRow
                            key={item.id}
                            label={item.label}
                            checked={
                                item.id === "showMyCountry"
                                    ? showMyCountry
                                    : item.id === "allowCookies"
                                        ? allowCookies
                                        : readReceipts
                            }
                            onCheckedChange={(value) => {
                                if (item.id === "showMyCountry") setShowMyCountry(value);
                                else if (item.id === "allowCookies") setAllowCookies(value);
                                else setReadReceipts(value);
                            }}
                            className="w-full"
                        />
                    ))}

                </div>
                <Button
                size="normal"
                    variant="destructive"
                    className="flex items-center justify-center gap-3 rounded-[10px] bg-state-error/90 text-base font-extrabold text-white hover:bg-state-error mt-10"
                >
                    Delete My Account
                    <Trash className="h-5 w-5 text-white" />
                </Button>
            </div>
        </section>
    );
}

export default PrivacyContent;
