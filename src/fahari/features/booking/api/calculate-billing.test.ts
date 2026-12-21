import { apiClient } from "@common/lib/api-client.ts"
import { mockGetUrls } from "@common/test/helpers/mocks.ts"
import { FahariApiPaths } from "@fahari/constants.ts"
import { billingQueryOptions } from "@fahari/features/booking/api/calculate-billing.ts"
import {
	RIDE_TIME_ZONE,
	formatPickedRideDateTime,
} from "@fahari/features/booking/format.ts"
import { QueryClient } from "@tanstack/react-query"
import { describe, expect, test, vi } from "vitest"

describe("ride fare lookup", () => {
	test("a round-trip fare lookup sends the picked clocks and Africa/Lagos", async () => {
		const pickupDay = new Date(2026, 11, 26)
		const returnDay = new Date(2026, 11, 27)
		const pickupDateTime = formatPickedRideDateTime(pickupDay, "00:00")
		const returnDateTime = formatPickedRideDateTime(returnDay, "11:00")
		mockGetUrls()
			.url(FahariApiPaths.RIDE_FARE)
			.respond({ amount: "69660.00" })
			.apply()

		await new QueryClient().fetchQuery(
			billingQueryOptions("araiye", pickupDateTime, returnDateTime),
		)

		expect(vi.mocked(apiClient.get)).toHaveBeenCalledWith(
			FahariApiPaths.RIDE_FARE,
			{
				params: {
					clientCode: "araiye",
					pickupDateTime,
					returnDateTime,
					timezone: RIDE_TIME_ZONE,
				},
			},
		)
		expect(pickupDateTime).toBe("2026-12-26T00:00:00")
		expect(returnDateTime).toBe("2026-12-27T11:00:00")
		expect(pickupDateTime).not.toMatch(/Z$/)
		expect(returnDateTime).not.toMatch(/Z$/)
	})

	test("a one-way fare lookup sends the picked pickup clock and Africa/Lagos", async () => {
		const pickupDateTime = formatPickedRideDateTime(
			new Date(2026, 11, 25),
			"11:00",
		)
		mockGetUrls()
			.url(FahariApiPaths.RIDE_FARE)
			.respond({ amount: "75000.00" })
			.apply()

		await new QueryClient().fetchQuery(
			billingQueryOptions("softdays", pickupDateTime),
		)

		expect(vi.mocked(apiClient.get)).toHaveBeenCalledWith(
			FahariApiPaths.RIDE_FARE,
			{
				params: {
					clientCode: "softdays",
					pickupDateTime,
					timezone: RIDE_TIME_ZONE,
				},
			},
		)
		expect(pickupDateTime).toBe("2026-12-25T11:00:00")
		expect(pickupDateTime).not.toMatch(/Z$/)
	})
})
