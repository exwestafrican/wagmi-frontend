import { toCreateRideRequest } from "@fahari/features/booking/api/create-ride-request.ts"
import { RIDE_TIME_ZONE } from "@fahari/features/booking/format.ts"
import type { Booking } from "@fahari/features/booking/schema/booking.schema.ts"
import { describe, expect, test } from "vitest"

const araIyeRoundTrip: Booking = {
	pickupAddress: "12 Admiralty Way, Lekki",
	nearestLandmark: "Opposite Shoprite",
	pickupDate: new Date(2026, 11, 25),
	pickupTime: "15:00",
	departureDate: new Date(2026, 11, 25),
	departureTime: "18:00",
	firstName: "Ada",
	lastName: "Okafor",
	email: "ada.okafor@gmail.com",
	phone: "08031234567",
}

describe("ride request payload", () => {
	test("a round-trip ride request sends the picked clocks and Africa/Lagos", () => {
		const request = toCreateRideRequest(
			araIyeRoundTrip,
			"araiye",
			1,
			"round_trip",
		)

		expect(request.pickupDateTime).toBe("2026-12-25T15:00:00")
		expect(request.departureDateTime).toBe("2026-12-25T18:00:00")
		expect(request.timezone).toBe(RIDE_TIME_ZONE)
		expect(request.pickupDateTime).not.toMatch(/Z$/)
		expect(request.departureDateTime).not.toMatch(/Z$/)
	})

	test("a one-way ride request sends the picked pickup clock and Africa/Lagos", () => {
		const request = toCreateRideRequest(
			{
				...araIyeRoundTrip,
				pickupTime: "11:00",
			},
			"softdays",
			1,
			"one_way",
		)

		expect(request.pickupDateTime).toBe("2026-12-25T11:00:00")
		expect(request.timezone).toBe("Africa/Lagos")
		expect(request).not.toHaveProperty("departureDateTime")
	})
})
