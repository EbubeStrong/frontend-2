import client from "@/config/client";
import type {
	RequestLocation,
	RequestLocationResponse,
	RequestSearchHomepage,
	RequestSearchHomepageResponse,
	RequestUploadGallery,
	RequestUploadGalleryResponse,
} from "@/types/home";
import { useMutation, UseMutationResult } from "@tanstack/react-query";

const CREATE_LOCATION_ENDPOINT = "/api/v1/location/create";
const SEARCH_HOMEPAGE_ENDPOINT = "/api/v1/page/search";
const UPLOAD_GALLERY_ENDPOINT = "/api/v1/page/create-upload";

export const useCreateLocation = (): UseMutationResult<
	RequestLocationResponse,
	unknown,
	RequestLocation,
	unknown
> => {
	return useMutation({
		mutationFn: async (payload: RequestLocation) => {
			const response = await client.post<RequestLocationResponse>(
				CREATE_LOCATION_ENDPOINT,
				payload.body
			);

			return response.data;
		},
	});
};

export const useSearchHomepage = (): UseMutationResult<
	RequestSearchHomepageResponse,
	unknown,
	RequestSearchHomepage,
	unknown
> => {
	return useMutation({
		mutationFn: async (payload: RequestSearchHomepage) => {
			const response = await client.get<RequestSearchHomepageResponse>(
				SEARCH_HOMEPAGE_ENDPOINT,
				{ params: payload.query }
			);

			return response.data;
		},
	});
};

export const buildUploadGalleryFormData = (
	payload: RequestUploadGallery["body"]
): FormData => {
	const formData = new FormData();

	formData.append("name", payload.name);
	formData.append("region", payload.region);
	formData.append("description", payload.description);
	formData.append("country", payload.country);
	formData.append("state", payload.state);
	formData.append("caption", payload.caption);
	formData.append("folder", payload.folder);
	formData.append("homepage", payload.homepage);

	return formData;
};

export const useUploadGallery = (): UseMutationResult<
	RequestUploadGalleryResponse,
	unknown,
	RequestUploadGallery,
	unknown
> => {
	return useMutation({
		mutationFn: async (payload: RequestUploadGallery) => {
			const formData = buildUploadGalleryFormData(payload.body);

			const response = await client.post<RequestUploadGalleryResponse>(
				UPLOAD_GALLERY_ENDPOINT,
				formData
			);

			return response.data;
		},
	});
};
