import { apiClient } from "@common/lib/api-client.ts"
import { mockGetUrls } from "@common/test/helpers/mocks.ts"
import { FahariApiPaths } from "@fahari/constants.ts"
import { billingQueryOptions } from "@fahari/features/booking/api/calculate-billing.ts"
import {
	RIDE_TIME_ZONE,
	formatRideDateTime,
} from "@fahari/features/booking/format.ts"
import { QueryClient } from "@tanstack/react-query"
import { describe, expect, test, vi } from "vitest"

describe("ride fare lookup", () => {
	test("a round-trip fare lookup sends the Lagos UTC times and Africa/Lagos", async () => {
		const pickupDay = new Date(2026, 11, 25)
		const pickupDateTime = formatRideDateTime(pickupDay, "15:00")
		const returnDateTime = formatRideDateTime(pickupDay, "18:00")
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
		expect(pickupDateTime).toBe("2026-12-25T14:00:00.000Z")
		expect(returnDateTime).toBe("2026-12-25T17:00:00.000Z")
	})

	test("a one-way fare lookup sends the Lagos pickup time and Africa/Lagos", async () => {
		const pickupDateTime = formatRideDateTime(new Date(2026, 11, 25), "11:00")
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
		expect(pickupDateTime).toBe("2026-12-25T10:00:00.000Z")
	})
})
