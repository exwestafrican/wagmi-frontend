import {
	OAKS_CARD_IMAGE_URL,
	type Residence,
	oaksResidence,
} from "@barn/data/residence.ts"

export type ResidenceListing = {
	name: string
	locationLabel: string
	description: string
	coverImageUrl: string
	availableLabel: string
}

export function listingFromResidence(
	residence: Residence,
	coverImageUrl: string,
): ResidenceListing {
	return {
		name: residence.name,
		locationLabel: residence.location,
		description: residence.description,
		coverImageUrl,
		availableLabel: "AVAILABLE TO RENT",
	}
}

export const oaksListing = listingFromResidence(
	oaksResidence,
	OAKS_CARD_IMAGE_URL,
)

export const residences = [oaksListing]
