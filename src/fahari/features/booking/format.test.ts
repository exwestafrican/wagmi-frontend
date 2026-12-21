import {
	formatPickedRideDateTime,
	lagosCalendarDay,
} from "@fahari/features/booking/format.ts"
import { describe, expect, test } from "vitest"

describe("ride date and time", () => {
	test("a ride clock is sent as the date and time the guest picked", () => {
		const pickupDay = new Date(2026, 11, 25)
		const midnightDay = new Date(2026, 11, 26)

		expect(formatPickedRideDateTime(pickupDay, "15:00")).toBe(
			"2026-12-25T15:00:00",
		)
		expect(formatPickedRideDateTime(pickupDay, "11:00")).toBe(
			"2026-12-25T11:00:00",
		)
		expect(formatPickedRideDateTime(midnightDay, "00:00")).toBe(
			"2026-12-26T00:00:00",
		)
		expect(formatPickedRideDateTime(midnightDay, "00:00")).not.toMatch(/Z$/)
	})

	test("the booking day follows Lagos, even when UTC is still on the previous date", () => {
		const lateUtcEvening = new Date("2026-12-21T23:30:00.000Z")
		const lagosDay = lagosCalendarDay(lateUtcEvening)

		expect(lagosDay.getFullYear()).toBe(2026)
		expect(lagosDay.getMonth()).toBe(11)
		expect(lagosDay.getDate()).toBe(22)
	})
})
