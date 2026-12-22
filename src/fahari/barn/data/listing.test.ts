import { listingFromResidence, oaksListing } from "@fahari/barn/data/listing.ts"
import {
	OAKS_CARD_IMAGE_URL,
	oaksResidence,
} from "@fahari/barn/data/residence.ts"
import { describe, expect, it } from "vitest"

describe("oaks listing", () => {
	it("uses schema listing fields and the confirmed card image", () => {
		expect(oaksListing).toEqual(
			listingFromResidence(oaksResidence, OAKS_CARD_IMAGE_URL),
		)
		expect(oaksListing.name).toBe("The Oaks")
		expect(oaksListing.locationLabel).toBe("OGBA, LAGOS")
		expect(oaksListing.meta).toBe(
			"Shared apartment · 3 private rooms · Ogba, Lagos",
		)
		expect(oaksListing.coverImageUrl).toBe("/barn/oaks/common_room.png")
		expect(oaksResidence.coverImageUrl).toBe("public/barn/oaks/foyer.png")
	})
})
