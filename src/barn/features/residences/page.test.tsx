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

		const heroBody = screen.getByText(
			"Thoughtfully kept apartments in designed for everyday ease, natural light, and a home that feels settled from day one.",
		)
		expect(heroBody).toBeInTheDocument()
		expect(heroBody).toHaveClass("w-full")
		expect(heroBody.className).not.toMatch(/max-w-/)
		expect(
			screen.queryByText(
				"Thoughtfully kept apartments in Ogba — designed for everyday ease, natural light, and a home that feels settled from day one.",
			),
		).not.toBeInTheDocument()
		expect(
			screen.getByRole("heading", { name: "the oaks" }),
		).toBeInTheDocument()
		expect(screen.getByText("ogba, lagos")).toBeInTheDocument()
		expect(
			screen.getByText("Shared apartment - 3 private rooms - ogba lagos"),
		).toBeInTheDocument()
		expect(screen.getByAltText("the oaks common room")).toHaveAttribute(
			"src",
			"/barn/oaks/common_room.png",
		)
		const listings = screen.getByTestId("barn-listings")
		expect(listings).toHaveClass("mx-auto", "max-w-[1200px]", "px-5")
		expect(listings.className).not.toMatch(/(?:^|\s)w-screen(?:\s|$)/)
		expect(screen.getByText("VIEW RESIDENCE →")).toBeInTheDocument()
		expect(
			screen.getByRole("button", { name: "SIGN UP FOR UPDATES" }),
		).toBeInTheDocument()
		expect(
			screen.getByRole("heading", { name: "More homes on the way" }),
		).toBeInTheDocument()
		expect(
			screen.getByRole("heading", { name: "Coming Soon" }),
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
		expect(screen.getByText("somewhere on earth")).toBeInTheDocument()
		expect(
			screen.queryByText("Ogba, Ikeja, Lagos, Nigeria"),
		).not.toBeInTheDocument()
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
