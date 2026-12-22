import { createAppRouter } from "@/app-router.tsx"
import LanguageProvider from "@common/i18n/LanguageProvider.tsx"
import renderWithQueryClient, {
	createTestQueryClient,
} from "@common/renderWithQueryClient.tsx"
import { RouterProvider } from "@tanstack/react-router"
import { screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

describe("Barn residences homepage", () => {
	it("renders the listings page at /barn on the Fahari host tree", async () => {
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
				screen.getByRole("heading", {
					name: "Quiet living, close to everything.",
				}),
			).toBeInTheDocument()
		})

		expect(
			screen.getByRole("heading", { name: "The Oaks" }),
		).toBeInTheDocument()
		expect(screen.getByText("OGBA, LAGOS")).toBeInTheDocument()
		expect(
			screen.getByText("Shared apartment · 3 private rooms · Ogba, Lagos"),
		).toBeInTheDocument()
		expect(screen.getByAltText("The Oaks common room")).toHaveAttribute(
			"src",
			"/barn/oaks/common_room.png",
		)
		expect(screen.getByText("VIEW RESIDENCE →")).toBeInTheDocument()
		expect(
			screen.getByRole("button", { name: "SIGN UP FOR UPDATES" }),
		).toBeInTheDocument()
		expect(screen.getByText("ABOUT")).toBeInTheDocument()
		expect(screen.getAllByText("CONTACT").length).toBeGreaterThan(0)
		expect(
			screen.queryByRole("link", { name: "ABOUT" }),
		).not.toBeInTheDocument()
		expect(
			screen.queryByRole("link", { name: "CONTACT" }),
		).not.toBeInTheDocument()
		expect(
			screen.queryByRole("link", { name: /VIEW RESIDENCE/ }),
		).not.toBeInTheDocument()
		expect(
			screen.getByRole("link", { name: "thebarnoaks@gmail.com" }),
		).toHaveAttribute("href", "mailto:thebarnoaks@gmail.com")
		expect(screen.queryByText("hello@thebarn.ng")).not.toBeInTheDocument()
		expect(router.state.location.pathname).toBe("/barn")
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
			screen.queryByRole("heading", {
				name: "Quiet living, close to everything.",
			}),
		).not.toBeInTheDocument()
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
})
