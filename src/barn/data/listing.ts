import { type Residence, oaksResidence } from "@barn/data/residence.ts"

export type ResidenceListing = {
	name: string
	locationLabel: string
	description: string
	coverImageUrl: string
	availableLabel: string
}

export function listingFromResidence(residence: Residence): ResidenceListing {
	return {
		name: residence.name,
		locationLabel: residence.location,
		description: residence.description,
		coverImageUrl: residence.coverImageUrl,
		availableLabel: "AVAILABLE TO RENT",
	}
}

export const oaksListing = listingFromResidence(oaksResidence)

export const residences = [oaksListing]
