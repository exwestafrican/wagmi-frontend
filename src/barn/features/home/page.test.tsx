import { createAppRouter } from "@/app-router.tsx"
import LanguageProvider from "@common/i18n/LanguageProvider.tsx"
import renderWithQueryClient, {
	createTestQueryClient,
} from "@common/renderWithQueryClient.tsx"
import { RouterProvider } from "@tanstack/react-router"
import { screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

describe("Barn route setup", () => {
	it("mounts /barn on the Fahari host", async () => {
		const queryClient = createTestQueryClient()
		const router = createAppRouter(queryClient, "fahari")
		await router.navigate({ to: "/barn" })

		renderWithQueryClient(
			<LanguageProvider>
				<RouterProvider router={router} context={{ queryClient }} />
			</LanguageProvider>,
			{ queryClient },
		)

		await waitFor(() => {
			expect(
				screen.getByRole("heading", { name: "The Barn" }),
			).toBeInTheDocument()
		})
		expect(router.state.location.pathname).toBe("/barn")
	})

	it("brands the tab as The Barn on /barn", async () => {
		const queryClient = createTestQueryClient()
		const router = createAppRouter(queryClient, "fahari")
		await router.navigate({ to: "/barn" })

		renderWithQueryClient(
			<LanguageProvider>
				<RouterProvider router={router} context={{ queryClient }} />
			</LanguageProvider>,
			{ queryClient },
		)

		await waitFor(() => {
			expect(document.title).toBe("The Barn")
		})
		expect(
			document
				.querySelector<HTMLLinkElement>('link[rel="icon"]')
				?.getAttribute("href"),
		).toBe("/barn-favicon.svg")
	})

	it("keeps the Fahari home page on /", async () => {
		const queryClient = createTestQueryClient()
		const router = createAppRouter(queryClient, "fahari")
		await router.navigate({ to: "/" })

		renderWithQueryClient(
			<LanguageProvider>
				<RouterProvider router={router} context={{ queryClient }} />
			</LanguageProvider>,
			{ queryClient },
		)

		await waitFor(() => {
			expect(
				screen.getByRole("heading", { name: "Fahari" }),
			).toBeInTheDocument()
		})
		expect(
			screen.queryByRole("heading", { name: "The Barn" }),
		).not.toBeInTheDocument()
	})
})
