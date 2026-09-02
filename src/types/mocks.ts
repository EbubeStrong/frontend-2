import type { AssetComponent } from "./assets";

export type AccessType = "General Access" | "VIP Access";

export interface DealIncludeItem {
	icon: AssetComponent;
	label: string;
}

export interface DealData {
	image: AssetComponent;
	title: string;
	city: string;
	state: string;
	rating: number;
	reviewCount: number;
	includes: DealIncludeItem[];
	price: number;
	accessType: AccessType;
	oldPrice: number;
	currency: string;
	subtitle: string;
}

export type Booking = {
	id: string;
	title: string;
	orderNo: string;
	dateRange: string;
	nights: number;
	pricePerNight: string;
	totalCost: string;
	address: string;
	guestName: string;
	guestId: string;
	guestRole: string;
	bookingStatus: string;
	transactionStatus: string;
};
