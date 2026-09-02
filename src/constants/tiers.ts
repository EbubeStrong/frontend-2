import type { ComponentType } from "react";
import type { ImageAssetProps } from "@/types/assets";
import {
	Property1AjalaTheTraveler,
	Property1CertifiedWanderer,
	Property1Explorer,
	Property1GlobeTrotter,
	Property1JourneyElite,
	Property1Pathfinder,
	Property1RouteMaster,
	Property1TrailBlazer,
	Property1Trailseeker,
	Property1Wayfarer,
} from "@/assets/images";

export type TravelTier =
	| "Explorer"
	| "Pathfinder"
	| "Trail Blazer"
	| "Trailseeker"
	| "Wayfarer"
	| "Route Master"
	| "Certified Wanderer"
	| "Globe Trotter"
	| "Journey Elite"
	| "Ajala the Traveler";

export const TRAVEL_TIER_MAP: Record<TravelTier, ComponentType<ImageAssetProps>> = {
	Explorer: Property1Explorer,
	Pathfinder: Property1Pathfinder,
	"Trail Blazer": Property1TrailBlazer,
	Trailseeker: Property1Trailseeker,
	Wayfarer: Property1Wayfarer,
	"Route Master": Property1RouteMaster,
	"Certified Wanderer": Property1CertifiedWanderer,
	"Globe Trotter": Property1GlobeTrotter,
	"Journey Elite": Property1JourneyElite,
	"Ajala the Traveler": Property1AjalaTheTraveler,
};

// Mock values — replace with API data when available
export const MOCK_TRAVEL_TIER: TravelTier = "Pathfinder";
export const MOCK_GENDER: "male" | "female" | "other" = "male";