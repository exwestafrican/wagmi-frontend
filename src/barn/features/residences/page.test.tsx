import { createAppRouter } from "@/app-router.tsx"
import LanguageProvider from "@common/i18n/LanguageProvider.tsx"
import renderWithQueryClient, {
	createTestQueryClient,
} from "@common/renderWithQueryClient.tsx"
import { RouterProvider } from "@tanstack/react-router"
import { screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

async function renderFahariPage(to: "/" | "/barn" | "/barn/iroko") {
	const queryClient = createTestQueryClient()
	const router = createAppRouter(queryClient, "fahari")
	await router.navigate({ to })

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
					name: "Young people deserve better homes.",
				}),
			).toBeInTheDocument()
		})

		const heroBody = screen.getByText(
			"Finding a decent, well-designed place in Lagos shouldn't be this hard. We're creating homes with natural light, thoughtful spaces, and everyday ease.",
		)
		expect(heroBody).toBeInTheDocument()
		expect(heroBody).toHaveClass("max-w-[576px]")
		expect(
			screen.queryByText(
				"Thoughtfully kept apartments in Ogba — designed for everyday ease, natural light, and a home that feels settled from day one.",
			),
		).not.toBeInTheDocument()
		expect(screen.getByRole("heading", { name: "iroko" })).toBeInTheDocument()
		expect(
			screen.queryByRole("heading", { name: "the oaks" }),
		).not.toBeInTheDocument()
		expect(screen.getByText("ogba, lagos")).toBeInTheDocument()
		expect(
			screen.getByText(
				"Your own private room in a shared 3-bedroom apartment.",
			),
		).toBeInTheDocument()
		expect(screen.getByAltText("iroko common room")).toHaveAttribute(
			"src",
			"/barn/oaks/common_room.jpg",
		)
		const listings = screen.getByTestId("barn-listings")
		expect(listings).toHaveClass("mx-auto", "max-w-[1200px]", "px-5")
		expect(listings.className).not.toMatch(/(?:^|\s)w-screen(?:\s|$)/)
		expect(screen.getByText("VIEW RESIDENCE →")).toBeInTheDocument()
		expect(
			screen.getByRole("link", { name: "SIGN UP FOR UPDATES" }),
		).toHaveAttribute("href", "https://zfrmz.com/ZpnJ0zUJEQB2Ycme49oa")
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
		expect(residenceLink).toHaveAttribute("href", "/barn/iroko")
		expect(residenceLink).toHaveClass("cursor-pointer")
		expect(
			screen.getByText("VIEW RESIDENCE →").closest("[data-slot='button']"),
		).toHaveAttribute("data-variant", "ghost")
		expect(
			screen.getByRole("link", { name: "thebarnoaks@gmail.com" }),
		).toHaveAttribute("href", "mailto:thebarnoaks@gmail.com")
		expect(screen.queryByText("somewhere on earth")).not.toBeInTheDocument()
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
				name: "Young people deserve better homes.",
			}),
		).not.toBeInTheDocument()
		expect(router.state.location.pathname).toBe("/")
	})

	it("does not show the interest button on the homepage", async () => {
		const router = await navigateToListingPage()

		await waitFor(() => {
			expect(
				screen.getByRole("heading", {
					name: "Young people deserve better homes.",
				}),
			).toBeInTheDocument()
		})

		expect(
			screen.queryByRole("link", { name: "Express Interest" }),
		).not.toBeInTheDocument()
		expect(router.state.location.pathname).toBe("/barn")
	})

	it("sends Express Interest on the Iroko page to the Barn interest form", async () => {
		const router = await renderFahariPage("/barn/iroko")

		await waitFor(() => {
			expect(
				screen.getByRole("link", { name: "Express Interest" }),
			).toBeInTheDocument()
		})

		const interest = screen.getByRole("link", { name: "Express Interest" })
		expect(interest).toHaveAttribute(
			"href",
			"https://zfrmz.com/OCXUjlVHFi8toOm5sVpc",
		)
		expect(interest).toHaveAttribute("target", "_blank")
		expect(interest).toHaveAttribute("rel", "noopener noreferrer")
		expect(router.state.location.pathname).toBe("/barn/iroko")
	})

	it("sends Sign up to the Barn signup form", async () => {
		await navigateToListingPage()

		await waitFor(() => {
			expect(screen.getByRole("heading", { name: "iroko" })).toBeInTheDocument()
		})

		const signup = screen.getByRole("link", { name: "SIGN UP FOR UPDATES" })
		expect(signup).toHaveAttribute(
			"href",
			"https://zfrmz.com/ZpnJ0zUJEQB2Ycme49oa",
		)
		expect(signup).toHaveAttribute("target", "_blank")
		expect(signup).toHaveAttribute("rel", "noopener noreferrer")
	})

	it("opens the Iroko page from the residence card", async () => {
		const user = userEvent.setup()
		const router = await navigateToListingPage()

		await waitFor(() => {
			expect(screen.getByRole("heading", { name: "iroko" })).toBeInTheDocument()
		})

		await user.click(screen.getByRole("link", { name: /VIEW RESIDENCE/ }))

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/barn/iroko")
		})
		expect(screen.getByRole("heading", { name: "iroko" })).toBeInTheDocument()
		expect(screen.getAllByText("ogba, lagos").length).toBeGreaterThan(0)
		expect(
			screen.queryByRole("heading", {
				name: "Young people deserve better homes.",
			}),
		).not.toBeInTheDocument()
	})

	it("renders the Iroko page at /barn/iroko", async () => {
		const router = await renderFahariPage("/barn/iroko")

		await waitFor(() => {
			expect(screen.getByRole("heading", { name: "iroko" })).toBeInTheDocument()
		})
		expect(router.state.location.pathname).toBe("/barn/iroko")
		expect(screen.getAllByText("ogba, lagos").length).toBeGreaterThan(0)
		expect(
			screen.getByRole("link", { name: "← ALL RESIDENCES" }),
		).toHaveAttribute("href", "/barn")
		expect(document.title).toBe("Iroko")
		expect(
			screen.getByText("costs below are shown per person"),
		).toBeInTheDocument()
		expect(screen.getByText("3-bedroom shared apartment")).toBeInTheDocument()
		expect(screen.getByText("AVAILABLE")).toBeInTheDocument()
		expect(
			screen.getByRole("heading", {
				name: "Designed to breathe — and work together.",
			}),
		).toBeInTheDocument()
		expect(screen.getByText("₦1,620,000")).toBeInTheDocument()
		expect(screen.getByText("₦96,712")).toBeInTheDocument()
		expect(screen.getByText("Total cost / person / year")).toBeInTheDocument()
		expect(screen.getByText("₦2,780,544")).toBeInTheDocument()
		expect(screen.getByText("₦600,000 / mo")).toBeInTheDocument()
		const user = userEvent.setup()
		await user.click(
			screen.getByRole("button", { name: "About Yearly rent / person" }),
		)
		expect(
			(await screen.findAllByText("We collect this once a year.")).length,
		).toBeGreaterThan(0)
		await user.click(
			screen.getByRole("button", { name: "About Utilities / person / mo" }),
		)
		expect(
			(await screen.findAllByText("This is charged monthly.")).length,
		).toBeGreaterThan(0)
		expect(screen.getByRole("heading", { name: "Airflow" })).toBeInTheDocument()
		expect(
			screen.getByRole("heading", { name: "Collaborative workspace" }),
		).toBeInTheDocument()
		expect(
			screen.getByAltText("iroko floor plan and movement paths"),
		).toHaveAttribute("src", "/barn/oaks/movement_path.png")
		expect(screen.getByAltText("iroko 1 of 11")).toHaveAttribute(
			"src",
			"/barn/oaks/common_room.jpg",
		)
		expect(screen.getByText("1 / 11")).toBeInTheDocument()
		expect(
			screen.getByRole("button", { name: "Previous photo" }),
		).toBeDisabled()

		await user.click(screen.getByRole("button", { name: "Enlarge floor plan" }))
		expect(
			screen.getByRole("heading", { name: "Floor plan" }),
		).toBeInTheDocument()
		await user.click(screen.getByRole("button", { name: "Close" }))
		expect(
			screen.queryByRole("heading", { name: "Floor plan" }),
		).not.toBeInTheDocument()

		await user.click(screen.getByRole("button", { name: "Next photo" }))
		expect(screen.getByAltText("iroko 2 of 11")).toHaveAttribute(
			"src",
			"/barn/oaks/foyer.jpg",
		)
		expect(screen.getByText("2 / 11")).toBeInTheDocument()

		await user.click(screen.getByRole("button", { name: "Previous photo" }))
		expect(screen.getByAltText("iroko 1 of 11")).toHaveAttribute(
			"src",
			"/barn/oaks/common_room.jpg",
		)
		expect(screen.getByText("1 / 11")).toBeInTheDocument()

		expect(screen.getByText("Facilities & amenities")).toBeInTheDocument()
		expect(screen.getByText("Washing Machine")).toBeInTheDocument()
		expect(screen.getByText("Generator")).toBeInTheDocument()
		expect(screen.getByText("Microwave")).toBeInTheDocument()
		expect(screen.getByText("Fitted Kitchen")).toBeInTheDocument()
		expect(screen.getByText("Fridge")).toBeInTheDocument()
		expect(screen.getAllByText("Included")).toHaveLength(5)
		expect(screen.queryByText("washing machine")).not.toBeInTheDocument()
		expect(
			screen.getByRole("heading", { name: "Monthly utilities" }),
		).toBeInTheDocument()
		expect(
			screen.getByText("Shared charges, billed per person each month."),
		).toBeInTheDocument()
		expect(screen.getByText("Facility Management")).toBeInTheDocument()
		expect(screen.getByText("Utility Management")).toBeInTheDocument()
		expect(screen.getByText("Water")).toBeInTheDocument()
		expect(screen.getByText("Internet")).toBeInTheDocument()
		expect(screen.getAllByText("₦25,000")).toHaveLength(2)
		expect(screen.getByText("₦23,145")).toBeInTheDocument()
		expect(screen.getByText("₦23,567")).toBeInTheDocument()
		expect(screen.queryByText("utility management")).not.toBeInTheDocument()
		await user.click(
			screen.getByRole("button", { name: "About Utility Management" }),
		)
		expect(
			(
				await screen.findAllByText(
					"We use this to maintain facilities provided like generator, pumping machine, fridge etc.",
				)
			).length,
		).toBeGreaterThan(0)

		expect(screen.getByRole("link", { name: "View on map" })).toHaveAttribute(
			"href",
			"https://maps.app.goo.gl/A82xZKyXVW3nVmsY6",
		)

		await user.click(screen.getByRole("button", { name: "VIEW ALL 11" }))
		expect(
			screen.getByRole("heading", { name: "All photographs" }),
		).toBeInTheDocument()
		const gallery = screen.getByRole("dialog")
		const galleryPhotos = within(gallery).getAllByRole("img")
		expect(galleryPhotos).toHaveLength(11)
		for (const photo of galleryPhotos) {
			expect(photo).toHaveAttribute("loading", "lazy")
		}
		await user.click(screen.getByRole("button", { name: "Close" }))
		expect(
			screen.queryByRole("heading", { name: "All photographs" }),
		).not.toBeInTheDocument()
	})

	it("does not render Iroko at /barn/oaks", async () => {
		const queryClient = createTestQueryClient()
		const router = createAppRouter(queryClient, "fahari")
		router.history.push("/barn/oaks")

		renderWithQueryClient(
			<LanguageProvider>
				<RouterProvider router={router} context={{ queryClient }} />
			</LanguageProvider>,
			{ queryClient },
		)

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/barn/oaks")
		})
		expect(
			screen.queryByRole("heading", { name: "iroko" }),
		).not.toBeInTheDocument()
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
