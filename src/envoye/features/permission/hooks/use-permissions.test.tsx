import { apiClient } from "@common/lib/api-client.ts"
import { createTestQueryClient } from "@common/renderWithQueryClient.tsx"
import { mockGetUrls } from "@common/test/helpers/mocks.ts"
import { ApiPaths, Permissions } from "@envoye/constants.ts"
import { usePermissions } from "@envoye/features/permission/hooks/use-permissions.ts"
import { QueryClientProvider } from "@tanstack/react-query"
import { renderHook, waitFor } from "@testing-library/react"
import { HttpStatusCode } from "axios"
import { describe, expect, test, vi } from "vitest"

function wrapper({ children }: { children: React.ReactNode }) {
	const queryClient = createTestQueryClient()
	return (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	)
}

describe("usePermissions", () => {
	test("treats every permission as missing while the request is loading", () => {
		vi.mocked(apiClient.get).mockReturnValue(new Promise(() => {}))

		const { result } = renderHook(() => usePermissions("kobomart"), {
			wrapper,
		})

		expect(result.current.isPending).toBe(true)
		expect(
			result.current.doesNotHavePermission(Permissions.MANAGE_CHANNELS),
		).toBe(true)
		expect(result.current.hasPermission(Permissions.MANAGE_CHANNELS)).toBe(
			false,
		)
	})

	test("reports a permission the teammate has", async () => {
		mockGetUrls()
			.url(ApiPaths.PERMISSIONS)
			.respond([Permissions.MANAGE_CHANNELS, Permissions.MANAGE_DEVICES])
			.apply()

		const { result } = renderHook(() => usePermissions("kobomart"), {
			wrapper,
		})

		await waitFor(() => {
			expect(result.current.isPending).toBe(false)
		})
		expect(result.current.hasPermission(Permissions.MANAGE_CHANNELS)).toBe(true)
		expect(
			result.current.doesNotHavePermission(Permissions.MANAGE_DEVICES),
		).toBe(false)
	})

	test("reports a permission the teammate does not have", async () => {
		mockGetUrls()
			.url(ApiPaths.PERMISSIONS)
			.respond([Permissions.MANAGE_DEVICES])
			.apply()

		const { result } = renderHook(() => usePermissions("kobomart"), {
			wrapper,
		})

		await waitFor(() => {
			expect(result.current.isPending).toBe(false)
		})
		expect(
			result.current.doesNotHavePermission(Permissions.MANAGE_CHANNELS),
		).toBe(true)
		expect(result.current.hasPermission(Permissions.MANAGE_CHANNELS)).toBe(
			false,
		)
	})

	test("treats every permission as missing when the request fails", async () => {
		mockGetUrls()
			.url(ApiPaths.PERMISSIONS)
			.fail(HttpStatusCode.InternalServerError)
			.apply()

		const { result } = renderHook(() => usePermissions("kobomart"), {
			wrapper,
		})

		await waitFor(() => {
			expect(result.current.isError).toBe(true)
		})
		expect(
			result.current.doesNotHavePermission(Permissions.MANAGE_CHANNELS),
		).toBe(true)
	})
})
