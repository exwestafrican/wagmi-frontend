import { formatRideDateTime } from "@fahari/features/booking/format.ts"
import { todayInNigeria } from "@fahari/features/booking/nigeria-time.ts"
import { describe, expect, test } from "vitest"

// These hold whatever timezone the tests run in: run them with
// TZ=America/Los_Angeles or TZ=Pacific/Auckland to see.
describe("Nigerian time on the booking page", () => {
	test("a picked date and time is sent as that time in Nigeria", () => {
		expect(formatRideDateTime(new Date(2026, 11, 25), "11:00")).toBe(
			"2026-12-25T10:00:00.000Z",
		)
		expect(formatRideDateTime(new Date(2026, 11, 25), "17:00")).toBe(
			"2026-12-25T16:00:00.000Z",
		)
	})

	test("half past midnight in Nigeria is still the previous day in UTC", () => {
		expect(formatRideDateTime(new Date(2026, 11, 25), "00:30")).toBe(
			"2026-12-24T23:30:00.000Z",
		)
	})

	test("today is the calendar day in Nigeria, not on the device", () => {
		// 23:30 UTC on 20 Dec is already 00:30 on 21 Dec in Nigeria.
		const lateEveningUtc = new Date("2026-12-20T23:30:00.000Z")
		const today = todayInNigeria(lateEveningUtc)
		expect([today.getFullYear(), today.getMonth(), today.getDate()]).toEqual([
			2026, 11, 21,
		])
		expect(today.getHours()).toBe(0)

		// 22:30 UTC on 20 Dec is 23:30 on 20 Dec in Nigeria.
		const earlier = todayInNigeria(new Date("2026-12-20T22:30:00.000Z"))
		expect([
			earlier.getFullYear(),
			earlier.getMonth(),
			earlier.getDate(),
		]).toEqual([2026, 11, 20])
	})
})
