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

function formatLocationLabel(location: string) {
	const parts = location.trim().split(/\s+/).filter(Boolean)
	if (parts.length === 2) {
		return `${parts[0]}, ${parts[1]}`.toUpperCase()
	}
	return location.toUpperCase()
}

export function listingFromResidence(
	residence: Residence,
	coverImageUrl: string,
): ResidenceListing {
	return {
		name: residence.name,
		locationLabel: formatLocationLabel(residence.location),
		description: residence.description,
		coverImageUrl,
		availableLabel: "AVAILABLE TO RENT",
	}
}

export const oaksListing = listingFromResidence(
	oaksResidence,
	OAKS_CARD_IMAGE_URL,
)
