import { createAppRouter } from "@/app-router.tsx"
import LanguageProvider from "@common/i18n/LanguageProvider.tsx"
import renderWithQueryClient, {
	createTestQueryClient,
} from "@common/renderWithQueryClient.tsx"
import { RouterProvider } from "@tanstack/react-router"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

async function renderFahariPage(
	to: "/" | "/barn" | "/barn/oaks" | "/barn/view",
	search?: { code: string },
) {
	const queryClient = createTestQueryClient()
	const router = createAppRouter(queryClient, "fahari")
	await router.navigate(search ? { to: "/barn/view", search } : { to })

	renderWithQueryClient(
		<LanguageProvider>
			<RouterProvider router={router} context={{ queryClient }} />
		</LanguageProvider>,
		{ queryClient },
	)

	return router
}

async function navigateToListingPage() {
	return renderFahariPage("/barn")
}

describe("Barn residences homepage", () => {
	it("renders the listings page at /barn on the Fahari host tree", async () => {
		const router = await navigateToListingPage()

		await waitFor(() => {
			expect(
				screen.getByRole("heading", {
					name: "Quiet living, close to everything.",
				}),
			).toBeInTheDocument()
		})

		const heroBody = screen.getByText(
			"Thoughtfully kept apartments designed for everyday ease, natural light, and a home that feels settled from day one.",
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
		expect(screen.getByText("LAGOS")).toBeInTheDocument()
		expect(screen.queryByText("LAGOS & BEYOND")).not.toBeInTheDocument()
		expect(screen.queryByText("ABOUT")).not.toBeInTheDocument()
		expect(screen.getAllByText("CONTACT")).toHaveLength(1)
		expect(screen.getAllByText("THE BARN").length).toBeGreaterThan(0)
		expect(
			screen.queryByRole("link", { name: "CONTACT" }),
		).not.toBeInTheDocument()
		const residenceLink = screen.getByRole("link", { name: /VIEW RESIDENCE/ })
		expect(residenceLink).toHaveAttribute("href", "/barn/view?code=oaks")
		expect(residenceLink).toHaveClass("cursor-pointer")
		expect(
			screen.getByText("VIEW RESIDENCE →").closest("[data-slot='button']"),
		).toHaveAttribute("data-variant", "ghost")
		expect(
			screen.getByRole("link", { name: "thebarnoaks@gmail.com" }),
		).toHaveAttribute("href", "mailto:thebarnoaks@gmail.com")
		expect(screen.getByText("somewhere on earth")).toBeInTheDocument()
		expect(
			screen.getByText(
				`© ${new Date().getFullYear()} The Barn. All rights reserved.`,
			),
		).toBeInTheDocument()
		expect(
			screen.queryByText("Ogba, Ikeja, Lagos, Nigeria"),
		).not.toBeInTheDocument()
		expect(screen.queryByText("hello@thebarn.ng")).not.toBeInTheDocument()
		expect(router.state.location.pathname).toBe("/barn")
	})

	it("keeps the Fahari home page on /", async () => {
		const router = await renderFahariPage("/")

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
		expect(router.state.location.pathname).toBe("/")
	})

	it("opens The Oaks page from the residence card", async () => {
		const user = userEvent.setup()
		const router = await navigateToListingPage()

		await waitFor(() => {
			expect(
				screen.getByRole("heading", { name: "the oaks" }),
			).toBeInTheDocument()
		})

		await user.click(screen.getByRole("link", { name: /VIEW RESIDENCE/ }))

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/barn/view")
		})
		expect(router.state.location.search).toEqual({ code: "oaks" })
		expect(
			screen.getByRole("heading", { name: "the oaks" }),
		).toBeInTheDocument()
		expect(screen.getByText("ogba, lagos")).toBeInTheDocument()
		expect(
			screen.queryByRole("heading", {
				name: "Quiet living, close to everything.",
			}),
		).not.toBeInTheDocument()
	})

	it("renders The Oaks page at /barn/view?code=oaks", async () => {
		const router = await renderFahariPage("/barn/view", { code: "oaks" })

		await waitFor(() => {
			expect(
				screen.getByRole("heading", { name: "the oaks" }),
			).toBeInTheDocument()
		})
		expect(router.state.location.pathname).toBe("/barn/view")
		expect(router.state.location.search).toEqual({ code: "oaks" })
		expect(screen.getByText("ogba, lagos")).toBeInTheDocument()
		expect(
			screen.getByRole("link", { name: "← ALL RESIDENCES" }),
		).toHaveAttribute("href", "/barn")
		expect(document.title).toBe("The Oaks")
	})

	it("redirects /barn/oaks to /barn/view?code=oaks", async () => {
		const router = await renderFahariPage("/barn/oaks")

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/barn/view")
		})
		expect(router.state.location.search).toEqual({ code: "oaks" })
		expect(
			screen.getByRole("heading", { name: "the oaks" }),
		).toBeInTheDocument()
	})

	it("brands the tab as The Barn on /barn", async () => {
		await navigateToListingPage()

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
