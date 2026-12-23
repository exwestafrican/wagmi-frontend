import {
	irokoResidence,
	residenceImages,
	residences,
} from "@barn/data/residence.ts"
import { IrokoDetails } from "@barn/features/residences/details/iroko.tsx"
import { describe, expect, it } from "vitest"

describe("oaks residence", () => {
	it("stores the homepage fields and the Oaks card image", () => {
		expect(irokoResidence.name).toBe("iroko")
		expect(irokoResidence.type).toBe("3-bedroom shared apartment")
		expect(irokoResidence.location).toBe("ogba, lagos")
		expect(irokoResidence.status).toBe("AVAILABLE")
		expect(irokoResidence.description).toBe(
			"Shared apartment - 3 private rooms - ogba lagos",
		)
		expect(irokoResidence.coverImageUrl).toBe("/barn/oaks/common_room.png")
		expect(irokoResidence.otherImages).toEqual([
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
		expect(irokoResidence.otherImages).not.toContain(
			irokoResidence.coverImageUrl,
		)
		expect(residenceImages(irokoResidence)).toEqual([
			irokoResidence.coverImageUrl,
			...irokoResidence.otherImages,
		])
		expect(irokoResidence.floorPlanImageUrl).toBe(
			"/barn/oaks/movement_path.png",
		)
		expect(residenceImages(irokoResidence)).not.toContain(
			irokoResidence.floorPlanImageUrl,
		)
		expect(irokoResidence.details).toBe(IrokoDetails)
		expect(residences).toEqual([irokoResidence])
		expect(irokoResidence.locationDetails).toEqual({
			heading: "Ogba, Lagos, Nigeria",
			description:
				"Ogba sits on the Ikeja corridor — self-sufficient for daily needs, with markets, banks, schools, and clinics close by, and a short hop to Alausa, Agidingbi, and the airport axis. Iroko keeps that convenience without losing a quieter residential feel.",
			mapUrl: "https://maps.app.goo.gl/A82xZKyXVW3nVmsY6",
			nearbyPlaces: [
				{ name: "Allen Avenue", time: "~20 min" },
				{ name: "Isalu Hospitals", time: "7 min" },
				{ name: "i-Fitness Gym, Acme", time: "14 min" },
				{ name: "Ikeja City Mall", time: "~10 min" },
			],
		})
		expect("landmarks" in irokoResidence).toBe(false)
	})
})
