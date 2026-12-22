import {
	listingFromResidence,
	oaksListing,
	residences,
} from "@barn/data/listing.ts"
import { OAKS_CARD_IMAGE_URL, oaksResidence } from "@barn/data/residence.ts"
import { describe, expect, it } from "vitest"

describe("oaks listing", () => {
	it("uses schema listing fields and the confirmed card image", () => {
		expect(oaksListing).toEqual(
			listingFromResidence(oaksResidence, OAKS_CARD_IMAGE_URL),
		)
		expect(oaksListing.name).toBe(oaksResidence.name)
		expect(oaksListing.name).toBe("the oaks")
		expect(oaksListing.locationLabel).toBe(oaksResidence.location)
		expect(oaksListing.locationLabel).toBe("ogba, lagos")
		expect(oaksListing.description).toBe(oaksResidence.description)
		expect(oaksListing.description).toBe(
			"Shared apartment - 3 private rooms - ogba lagos",
		)
		expect(oaksListing.coverImageUrl).toBe("/barn/oaks/common_room.png")
		expect(oaksResidence.coverImageUrl).toBe("public/barn/oaks/foyer.png")
		expect(residences).toEqual([oaksListing])
	})
})
