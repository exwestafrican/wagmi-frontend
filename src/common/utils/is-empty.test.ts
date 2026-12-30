import { isEmpty } from "@common/utils/is-empty.ts"
import { describe, expect, test } from "vitest"

describe("isEmpty", () => {
	test("returns true when the workspace has no shared inboxes", () => {
		expect(isEmpty([])).toBe(true)
	})

	test("returns false when the workspace has a shared inbox", () => {
		expect(isEmpty([{ name: "Support" }])).toBe(false)
	})
})
