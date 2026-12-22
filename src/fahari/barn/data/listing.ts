import {
	OAKS_CARD_IMAGE_URL,
	type Residence,
	oaksResidence,
} from "@fahari/barn/data/residence.ts"

export type ResidenceListing = {
	name: string
	locationLabel: string
	meta: string
	coverImageUrl: string
	availableLabel: string
}

function titleCaseWords(value: string) {
	return value
		.split(/\s+/)
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
		.join(" ")
}

function formatLocationLabel(location: string) {
	const parts = location.trim().split(/\s+/).filter(Boolean)
	if (parts.length === 2) {
		return `${parts[0]}, ${parts[1]}`.toUpperCase()
	}
	return location.toUpperCase()
}

function formatListingMeta(description: string, location: string) {
	const locationTitle = titleCaseWords(location).replace(" ", ", ")
	const parts = description.split(" - ").map((part) => part.trim())
	if (parts.length === 0) {
		return description
	}
	const last = parts.at(-1)?.toLowerCase()
	if (last === location.trim().toLowerCase()) {
		parts[parts.length - 1] = locationTitle
	}
	return parts.join(" · ")
}

export function listingFromResidence(
	residence: Residence,
	coverImageUrl: string,
): ResidenceListing {
	return {
		name: titleCaseWords(residence.name),
		locationLabel: formatLocationLabel(residence.location),
		meta: formatListingMeta(residence.description, residence.location),
		coverImageUrl,
		availableLabel: "AVAILABLE TO RENT",
	}
}

export const oaksListing = listingFromResidence(
	oaksResidence,
	OAKS_CARD_IMAGE_URL,
)
