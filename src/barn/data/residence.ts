import irokoData from "@barn/data/iroko.json"
import { IrokoDetails } from "@barn/features/residences/details/iroko.tsx"
import type { ComponentType } from "react"

export enum ResidenceStatus {
	AVAILABLE = "AVAILABLE",
}

export type Residence = {
	name: string
	description: string
	type: string
	location: string
	status: ResidenceStatus
	yearlyRent: number
	numberOfPerson: number
	recommendedIncomeLevel: number
	coverImageUrl: string
	otherImages: string[]
	floorPlanImageUrl: string
	details: ComponentType<{ residence: Residence }>
	facilityAndAmenities: {
		name: string
		tooltip?: string
	}[]
	monthlyUtilities: {
		name: string
		amount: number
		tooltip?: string
		description?: string
	}[]
	locationDetails: {
		heading: string
		description: string
		mapUrl: string
		nearbyPlaces: {
			name: string
			time: string
		}[]
	}
}

// Demo residence from Tumisé. Homepage listing fields come from this object.
export const irokoResidence: Residence = {
	...irokoData,
	status: ResidenceStatus.AVAILABLE,
	details: IrokoDetails,
}

export const residences = [irokoResidence]

// Slideshow order: cover first, then the other photographs.
export function residenceImages(residence: Residence): string[] {
	return [residence.coverImageUrl, ...residence.otherImages].filter(
		(src) => src.length > 0,
	)
}

export const BARN_CONTACT_EMAIL = "thebarnoaks@gmail.com"

export const BARN_SIGNUP_URL = "https://zfrmz.com/ZpnJ0zUJEQB2Ycme49oa"

export const BARN_EXPRESS_INTEREST_URL =
	"https://zfrmz.com/OCXUjlVHFi8toOm5sVpc"
