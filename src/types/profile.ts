export interface UploadProfilePhotoRequestBody {
	profile: File | Blob;
	folder: string;
	userId: string;
}

export interface UploadedProfilePhoto {
	id?: string;
	caption?: string;
	image_url?: string;
	image_url_local?: string;
	[key: string]: unknown;
}

export interface UploadProfilePhotoData {
	id?: string;
	userId?: string;
	user_id?: string;
	profile?: UploadedProfilePhoto;
	gallery?: UploadedProfilePhoto;
	image_url?: string;
	[key: string]: unknown;
}

export interface UploadProfilePhotoResponsePayload {
	status: string;
	code: number;
	reason: string;
	message: string;
	data: UploadProfilePhotoData;
	timestamp: string;
	requestId: string;
	[key: string]: unknown;
}

export interface RequestUploadProfilePhotoResponse {
	message: string;
	response: UploadProfilePhotoResponsePayload;
}

export type RequestUploadProfilePhoto = rootsnroutes.Request<
	null,
	null,
	UploadProfilePhotoRequestBody
> & {
	body: UploadProfilePhotoRequestBody;
};

export interface UpdateProfileVendorRequestBody {
	DateOfIncorporation?: string;
	CountryOfBusinessOper?: string;
	AddressOfBusiness?: string;
	state?: string;
	city?: string;
	zipcode?: number | string;
	countriesOperating?: string[];
	spokenLanguages?: string[];
	noOfEmployees?: number;
	phone?: string;
	mobile?: string;
	socials?: string[];
	natureBusines?: string[];
	businessDescription?: string;
	[key: string]: unknown;
}

export interface UpdateProfileVendorResponsePayload {
	status: string;
	code: number;
	reason: string;
	message: string;
	data: {
		UpdatedVendor: Record<string, unknown>;
	};
	timestamp: string;
	requestId: string;
}

export interface UpdateProfileVendorApiResponse {
	message: string;
	response: UpdateProfileVendorResponsePayload;
}

export type RequestUpdateProfileVendor = rootsnroutes.Request<
	null,
	null,
	UpdateProfileVendorRequestBody
> & {
	body: UpdateProfileVendorRequestBody;
};

export type RequestUpdateProfileVendorResponse = UpdateProfileVendorApiResponse;

// ===== PROFILE COMPONENT PROPS =====

export interface ProfileSidebarProps {
  profile?: {
    fullName: string;
    emailAddress: string;
    accountStatus: string;
    avatarUrl?: string;
    isVerified?: boolean;
  };
  userData?: {
    name: string;
    email: string;
    status: string;
    avatarUrl: string;
    isVerified: boolean;
  };
}

export interface ProfileNavItem {
  routePath: string;
  label: string;
  section: string;
  iconName: string;
}

// ===== PROFILE SECTION PAGE =====

import type { ComponentType } from "react";

export interface ProfileSectionPageProps {
  section: ComponentType;
}

// ===== PROFILE INFORMATION FORM =====

export type Option = { value: string; label: string };

export type ProfileFormState = {
  dateOfBirth: Date | undefined;
  countryOfResidence: string;
  nationality: string;
  gender: string;
  spokenLanguages: string[];
  petOwner: string;
  address: string;
  state: string;
  city: string;
  zipCode: string;
  phoneCode: string;
  phoneNumber: string;
  emergencyCode: string;
  emergencyContact: string;
  countriesVisited: string[];
  countriesToVisit: string[];
  hobbiesAndInterest: string[];
  aboutMe: string;
  verificationType: string;
  idNumber: string;
  verificationStatus: string;
  idDocumentName: string;
};

// ===== SECURITY & PRIVACY =====

export type TwoFactorType = "pin" | "biometrics";

export type PrivacyToggleItem = {
  id: string;
  label: string;
};
