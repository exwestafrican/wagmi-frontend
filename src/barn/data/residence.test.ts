import { oaksResidence, residences } from "@barn/data/residence.ts"
import { describe, expect, it } from "vitest"

describe("oaks residence", () => {
	it("stores the homepage fields and the Oaks card image", () => {
		expect(oaksResidence.name).toBe("iroko")
		expect(oaksResidence.location).toBe("ogba, lagos")
		expect(oaksResidence.description).toBe(
			"Shared apartment - 3 private rooms - ogba lagos",
		)
		expect(oaksResidence.coverImageUrl).toBe("/barn/oaks/common_room.png")
		expect(oaksResidence.otherImages).toEqual([
			"/barn/oaks/foyer.png",
			"/barn/oaks/common_room_and_dinning.png",
			"/barn/oaks/dinning.png",
			"/barn/oaks/dinning_wide.png",
			"/barn/oaks/kitchen_from_entrance.png",
			"/barn/oaks/kitchen_wide.png",
			"/barn/oaks/bedroom_1.png",
			"/barn/oaks/bedroom_2.png",
			"/barn/oaks/bedroom_3.png",
			"/barn/oaks/bathroom.png",
		])
		expect(oaksResidence.otherImages).not.toContain(oaksResidence.coverImageUrl)
		expect(residences).toEqual([oaksResidence])
	})
})
