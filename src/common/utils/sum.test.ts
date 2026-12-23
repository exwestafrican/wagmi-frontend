import { sum } from "@common/utils/sum.ts"
import { describe, expect, test } from "vitest"

describe("sum", () => {
	test("adds Iroko monthly utility amounts", () => {
		const facilityManagement = 75_000
		const utilityManagement = 75_000
		const water = 69_434.67
		const internet = 70_701

		expect(sum([facilityManagement, utilityManagement, water, internet])).toBe(
			290_135.67,
		)
	})

	test("returns 0 when there are no amounts", () => {
		expect(sum([])).toBe(0)
	})
})
