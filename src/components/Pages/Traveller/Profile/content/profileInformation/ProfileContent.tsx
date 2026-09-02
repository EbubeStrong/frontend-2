"use client";
import { useState } from "react";
import { CheckedIcon, PencilSimpleLine } from "@/assets/svgIcons";
import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";
import { Avatar, AvatarFallback } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import DatePicker from "@/components/ui/DatePicker";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useUserProfile } from "@/hooks/useUserProfile";
import { findLabel, renderListValue } from "@/lib/profileUtils";
import type { ProfileFormState } from "@/types/profile";
import {
    cityOptions,
    countryOptions,
    genderOptions,
    hobbyOptions,
    initialProfileFormState,
    petOwnerOptions,
    phoneCodeOptions,
    spokenLanguageOptions,
    stateOptions,
    verificationTypeOptions,
} from "@/constants/profile";
import { FieldBlock } from "./components/FieldBlock";
import { ProfileRow } from "./components/ProfileRow";
import { ProfileSelectField, profileControlClass } from "./components/ProfileSelectField";
import { SearchableMultiSelect } from "./components/SearchableMultiSelect";
import { SearchableProfileSelect } from "./components/SearchableProfileSelect";
import { ViewValue } from "./components/ViewValue";
import { StateBadgeErrorPoint } from "@/assets/images";

export default function ProfileContent() {
    const { user, userRole, GenderAvatar } = useUserProfile();
    const [isEditing, setIsEditing] = useState(false);
    const [formState, setFormState] = useState<ProfileFormState>(initialProfileFormState);

    const updateField = <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => {
        setFormState((current) => ({ ...current, [key]: value }));
    };
    const aboutMeRows = Math.max(6, Math.ceil(formState.aboutMe.length / 90));

    return (
        <section className="px-15 pb-5">
            <div className="sticky top-0 z-10 bg-white">
                <PageBreadcrumb items={[{ label: "Profile" }, { label: "Personal Information" }]} className="ml-[-13px]" />
            </div>
            <h1 className="font-bricolage-grotesque text-[36px] font-bold text-primary-blue-500">Personal Information</h1>

            <ProfileHeader user={user} userRole={userRole} AvatarComponent={GenderAvatar} isEditing={isEditing} onEdit={() => setIsEditing(true)} />

            <div className="mt-10 space-y-10">
                <ProfileRow>
                    <FieldBlock label="Date of Birth">
                        {isEditing ?
                            <DatePicker value={formState.dateOfBirth} onChange={(value) => updateField("dateOfBirth", value)} className={profileControlClass} style={{ height: "48px", padding: "8px", color: "black", width: "100%", maxWidth: "320px", backgroundColor: "transparent" }} />
                            : <ViewValue value="24 Dec 1992" />}
                    </FieldBlock>

                    <FieldBlock label="Country of Residence">{isEditing ? <SearchableProfileSelect options={countryOptions} value={formState.countryOfResidence} onChange={(value) => updateField("countryOfResidence", value)} placeholder="Select country" style={{ height: "48px", width: "100%", maxWidth: "320px", padding: "8px" }} /> : <ViewValue value={findLabel(countryOptions, formState.countryOfResidence)} />}</FieldBlock>

                    <FieldBlock label="Nationality">{isEditing ? <SearchableProfileSelect options={countryOptions} value={formState.nationality} onChange={(value) => updateField("nationality", value)} placeholder="Select nationality" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value="American" />}</FieldBlock>
                </ProfileRow>

                <ProfileRow>
                    <FieldBlock label="Gender">{isEditing ? <ProfileSelectField options={genderOptions} value={formState.gender} onChange={(value) => updateField("gender", value)} placeholder="Select gender" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={findLabel(genderOptions, formState.gender)} />}</FieldBlock>

                    <FieldBlock label="Spoken Languages">{isEditing ? <SearchableMultiSelect options={spokenLanguageOptions} values={formState.spokenLanguages} onChange={(value) => updateField("spokenLanguages", value)} placeholder="Search languages" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={renderListValue(spokenLanguageOptions, formState.spokenLanguages)} />}</FieldBlock>

                    <FieldBlock label="Pet Owner">{isEditing ? <ProfileSelectField options={petOwnerOptions} value={formState.petOwner} onChange={(value) => updateField("petOwner", value)} placeholder="Select option" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={findLabel(petOwnerOptions, formState.petOwner)} />}</FieldBlock>
                </ProfileRow>

                <ProfileRow className="grid-cols-1  md:grid-cols-1 lg:grid-cols-1">
                    <FieldBlock label="Address" >{isEditing ? <Input value={formState.address} onChange={(event) => updateField("address", event.target.value)} placeholder="Street Address" className={profileControlClass} style={{ height: "48px", padding: "8px", width: "100%" }} /> : <ViewValue value={formState.address} />}</FieldBlock>
                </ProfileRow>

                <ProfileRow>
                    <FieldBlock label="State">{isEditing ? <SearchableProfileSelect options={stateOptions} value={formState.state} onChange={(value) => updateField("state", value)} placeholder="Select state" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={findLabel(stateOptions, formState.state)} />}</FieldBlock>

                    <FieldBlock label="City">{isEditing ? <SearchableProfileSelect options={cityOptions} value={formState.city} onChange={(value) => updateField("city", value)} placeholder="Select city" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={findLabel(cityOptions, formState.city)} />}</FieldBlock>

                    <FieldBlock label="Zip Code">{isEditing ? <Input value={formState.zipCode} onChange={(event) => updateField("zipCode", event.target.value)} placeholder="Zip code" className={profileControlClass} style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={formState.zipCode} />}</FieldBlock>
                </ProfileRow>

                <ProfileRow className="grid-cols-2">
                    <FieldBlock label="Phone Number">{isEditing ? <ContactField code={formState.phoneCode} number={formState.phoneNumber} onCodeChange={(value) => updateField("phoneCode", value)} onNumberChange={(value) => updateField("phoneNumber", value)} placeholder="Phone number" /> : <ViewValue value={`${formState.phoneCode} ${formState.phoneNumber}`} />}</FieldBlock>

                    <FieldBlock label="Emergency Contact">{isEditing ? <ContactField code={formState.emergencyCode} number={formState.emergencyContact} onCodeChange={(value) => updateField("emergencyCode", value)} onNumberChange={(value) => updateField("emergencyContact", value)} placeholder="Emergency contact" /> : <ViewValue value={`${formState.emergencyCode} ${formState.emergencyContact}`} />}</FieldBlock>
                </ProfileRow>

                <ProfileRow className="grid-cols-2">
                    <FieldBlock label="Countries Visited">{isEditing ? <SearchableMultiSelect options={countryOptions} values={formState.countriesVisited} onChange={(value) => updateField("countriesVisited", value)} placeholder="Search countries" style={{ height: "96px", padding: "8px", width: "100%", maxWidth: "321px", }} /> : <ViewValue value={renderListValue(countryOptions, formState.countriesVisited)} />}</FieldBlock>

                    <FieldBlock label="Where would you like to visit">{isEditing ? <SearchableMultiSelect options={countryOptions} values={formState.countriesToVisit} onChange={(value) => updateField("countriesToVisit", value)} placeholder="Search countries" style={{ height: "96px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={renderListValue(countryOptions, formState.countriesToVisit)} />}</FieldBlock>
                </ProfileRow>

                <ProfileRow><FieldBlock label="Hobbies & Interest">{isEditing ? <SearchableMultiSelect options={hobbyOptions} values={formState.hobbiesAndInterest} onChange={(value) => updateField("hobbiesAndInterest", value)} placeholder="Search hobbies" style={{ height: "96px", width: "100%", maxWidth: "321px", }} /> : <ViewValue value={renderListValue(hobbyOptions, formState.hobbiesAndInterest)} />}</FieldBlock></ProfileRow>

                <AboutMeEditor isEditing={isEditing} value={formState.aboutMe} rows={aboutMeRows} onChange={(value) => updateField("aboutMe", value)} />
                {isEditing && <Button type="button" className="min-w-0! h-9! min-h-0! rounded-md! bg-primary-yellow-500 px-4! py-2! text-xs font-extrabold text-white hover:bg-primary-yellow-500/90" style={{ width: "84px", minWidth: "84px", height: "36px", minHeight: "36px" }} onClick={() => setIsEditing(false)}>Save Changes</Button>}
                <VerificationSection formState={formState} isEditing={isEditing} updateField={updateField} AvatarComponent={GenderAvatar} />
            </div>
        </section>
    );
}

function ProfileHeader({ user, userRole, AvatarComponent, isEditing, onEdit }: { user: { name: string; email: string }; userRole: string; AvatarComponent: React.ComponentType; isEditing: boolean; onEdit: () => void }) {
    return <div className="flex items-center justify-between gap-3"><div className="mt-30 flex items-center gap-10">
        <Avatar className="h-[160px] w-[160px] shrink-0 overflow-hidden">
            <AvatarFallback className="flex items-center justify-center bg-transparent p-0 [&>img]:h-full [&>img]:w-full">
                <AvatarComponent />
            </AvatarFallback>
        </Avatar><div className="flex flex-col gap-0.5"><div className="flex items-center gap-2"><p className="font-manrope text-[20px] font-extrabold text-primary-blue-500">{user.name}</p><CheckedIcon className="h-[21px] w-[21px]" /></div><span className="font-manrope text-[18px] text-black-3/80">{user.email}</span><span className="font-manrope text-[18px] text-primary-yellow-500">{userRole}</span></div></div>
        {!isEditing && <Button size="normal" variant="primary" className=" rounded-md! bg-primary-blue-500 px-4! py-2! text-xs font-extrabold text-white hover:bg-primary-yellow-500/95" onClick={onEdit}>Edit <PencilSimpleLine fill className="ml-1 brightness-0 invert" /></Button>}</div>;
}

function ContactField({ code, number, onCodeChange, onNumberChange, placeholder }: { code: string; number: string; onCodeChange: (value: string) => void; onNumberChange: (value: string) => void; placeholder: string }) {
    return <div className="flex w-full items-center gap-2">
        <div className="shrink-0">
            <SearchableProfileSelect options={phoneCodeOptions} value={code} onChange={onCodeChange} placeholder="Code" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "96px", }} />
        </div>
        <Input value={number} onChange={(event) => onNumberChange(event.target.value)} placeholder={placeholder} className={profileControlClass} style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} />
    </div>;
}

function AboutMeEditor({ isEditing, value, rows, onChange }: { isEditing: boolean; value: string; rows: number; onChange: (value: string) => void }) {
    return <div className="space-y-3 pt-3"><h2 className="font-bricolage-grotesque text-[22px] font-extrabold text-primary-blue-500">About Me</h2>{isEditing ? <Textarea value={value} onChange={(event) => onChange(event.target.value)} rows={rows} cols={80} className="min-h-40 rounded border-grey-4 bg-white text-xs leading-6 focus-visible:border-primary-blue-500" /> : <p className="whitespace-pre-line font-manrope text-[16px] leading-7 text-black-2">{value}</p>}</div>;
}

function VerificationSection({ formState, isEditing, updateField, AvatarComponent }: { formState: ProfileFormState; isEditing: boolean; updateField: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void; AvatarComponent: React.ComponentType<{ src?: string; alt?: string }> }) {
    return (
        <>
            <div className="space-y-4 pt-2">
                <div className="max-w-sm">
                    <FieldBlock label="Verification">{isEditing ? <ProfileSelectField options={verificationTypeOptions} value={formState.verificationType} onChange={(value) => updateField("verificationType", value)} placeholder="Select verification" style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} /> : <ViewValue value={findLabel(verificationTypeOptions, formState.verificationType)} />}</FieldBlock>
                </div>

                <div className="flex justify-between gap-5">
                    <FieldBlock label="ID Number">
                        <Input value={formState.idNumber} onChange={(event) => updateField("idNumber", event.target.value)} placeholder="Placeholder" className={profileControlClass} style={{ height: "48px", padding: "8px", width: "100%", maxWidth: "320px", }} />
                    </FieldBlock>

                    <FieldBlock label="" style={{ height: "48px", width: "100%", maxWidth: "420px", }} >
                        <div className="space-y-1" >
                            <div className="flex min-h-9 items-center gap-2 rounded border border-grey-4 bg-white px-2 py-1"><span className="flex-1 truncate text-xs text-grey-3">{formState.idDocumentName || "No file selected"}</span>
                                <Button type="button" className="ml-auto shrink-0 rounded-[4px] bg-primary-blue-500 px-3 text-xs font-bold text-white hover:bg-primary-blue-500/90" style={{ width: "108px", height: "47px", flexShrink: 0 }}><label htmlFor="id-document-upload" className="flex h-full w-full cursor-pointer items-center justify-center">Browse</label><input id="id-document-upload" type="file" accept=".jpg,.jpeg,.pdf" className="hidden" onChange={(event) => updateField("idDocumentName", event.target.files?.[0]?.name || "")} /></Button></div><p className="text-[10px] text-grey-3">File must be .jpg or .pdf and not more than 5MB.</p>
                        </div></FieldBlock></div>
            </div>
            <FieldBlock label="Status">
                <div className="flex items-center justify-between w-full md:max-w-[450px]">
                    <Button size="tiny" className="font-extrabold font-manrope text-[16px] text-white">Verify</Button>

                    <div className="flex gap-4 items-center">
                        <h3 className="text-[16px] font-extrabold font-manrope text-primary-blue-500">Identity Unverified</h3>
                        <div className="relative">
                            <AvatarComponent />
                            <StateBadgeErrorPoint className="absolute bottom-[-3px] right-[-3px]"/>
                        </div>
                    </div>
                </div>
            </FieldBlock>
        </>
    )
}