import client from "@/config/client";
import {
	RequestUploadProfilePhoto,
	RequestUploadProfilePhotoResponse,
	RequestUpdateProfileVendor,
	RequestUpdateProfileVendorResponse,
} from "@/types/profile";
import { useMutation, UseMutationResult } from "@tanstack/react-query";

const UPLOAD_PROFILE_PHOTO_ENDPOINT = "/api/v1/auth/upload";

export const buildUploadProfilePhotoFormData = (
	payload: RequestUploadProfilePhoto["body"]
): FormData => {
	const formData = new FormData();

	formData.append("profile", payload.profile);
	formData.append("folder", payload.folder);
	formData.append("userId", payload.userId);

	return formData;
};

export const useUploadProfilePhoto = (): UseMutationResult<
	RequestUploadProfilePhotoResponse,
	unknown,
	RequestUploadProfilePhoto,
	unknown
> => {
	return useMutation({
		mutationFn: async (payload: RequestUploadProfilePhoto) => {
			const formData = buildUploadProfilePhotoFormData(payload.body);

			const response = await client.post<RequestUploadProfilePhotoResponse>(
				UPLOAD_PROFILE_PHOTO_ENDPOINT,
				formData
			);

			return response.data;
		},
	});
};

const UPDATE_PROFILE_VENDOR_ENDPOINT = "/api/v1/auth/profile-vendor";

export const useUpdateProfileVendor = (): UseMutationResult<
	RequestUpdateProfileVendorResponse,
	unknown,
	RequestUpdateProfileVendor,
	unknown
> => {
	return useMutation({
		mutationFn: async (payload: RequestUpdateProfileVendor) => {
			const response = await client.post<RequestUpdateProfileVendorResponse>(
				UPDATE_PROFILE_VENDOR_ENDPOINT,
				payload.body
			);

			return response.data;
		},
	});
};
