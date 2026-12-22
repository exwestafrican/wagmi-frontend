import { oaksResidence, residences } from "@barn/data/residence.ts"
import { describe, expect, it } from "vitest"

describe("oaks residence", () => {
	it("stores the homepage fields and the Oaks card image", () => {
		expect(oaksResidence.name).toBe("the oaks")
		expect(oaksResidence.location).toBe("ogba, lagos")
		expect(oaksResidence.description).toBe(
			"Shared apartment - 3 private rooms - ogba lagos",
		)
		expect(oaksResidence.coverImageUrl).toBe("/barn/oaks/common_room.png")
		expect(residences).toEqual([oaksResidence])
	})
})
