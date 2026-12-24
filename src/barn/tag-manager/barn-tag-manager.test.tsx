import { createAppRouter } from "@/app-router.tsx"
import {
	BARN_GTM_NOSCRIPT_SRC,
	BARN_GTM_SCRIPT_SRC,
} from "@barn/tag-manager/barn-tag-manager.tsx"
import LanguageProvider from "@common/i18n/LanguageProvider.tsx"
import renderWithQueryClient, {
	createTestQueryClient,
} from "@common/renderWithQueryClient.tsx"
import { RouterProvider } from "@tanstack/react-router"
import { act, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const requestedGtmScripts: string[] = []

function gtmScript() {
	return document.querySelector<HTMLScriptElement>(
		`script[src="${BARN_GTM_SCRIPT_SRC}"]`,
	)
}

function gtmNoscriptIframe() {
	return document.querySelector<HTMLIFrameElement>(
		`noscript iframe[src="${BARN_GTM_NOSCRIPT_SRC}"]`,
	)
}

async function renderFahariRoute(to: "/" | "/barn" | "/barn/iroko") {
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

beforeEach(() => {
	requestedGtmScripts.length = 0
	for (const node of document.querySelectorAll(
		`script[src="${BARN_GTM_SCRIPT_SRC}"], script[data-barn-gtm], noscript[data-barn-gtm]`,
	)) {
		node.remove()
	}

	const originalCreateElement = document.createElement.bind(document)
	vi.spyOn(document, "createElement").mockImplementation((tagName, options) => {
		const element = originalCreateElement(tagName, options)
		if (tagName.toLowerCase() === "script") {
			const script = element as HTMLScriptElement
			const descriptor = Object.getOwnPropertyDescriptor(
				HTMLScriptElement.prototype,
				"src",
			)
			Object.defineProperty(script, "src", {
				configurable: true,
				get() {
					return descriptor?.get?.call(script) ?? ""
				},
				set(value: string) {
					if (value.includes("googletagmanager.com/gtm.js")) {
						requestedGtmScripts.push(value)
					}
					descriptor?.set?.call(script, value)
				},
			})
		}
		return element
	})
})

afterEach(() => {
	vi.restoreAllMocks()
})

describe("Barn Tag Manager", () => {
	it("requests the GTM script on /barn", async () => {
		const router = await renderFahariRoute("/barn")

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/barn")
			expect(requestedGtmScripts).toContain(BARN_GTM_SCRIPT_SRC)
		})
		expect(gtmScript()).toHaveAttribute("src", BARN_GTM_SCRIPT_SRC)
		expect(gtmNoscriptIframe()).toHaveAttribute("src", BARN_GTM_NOSCRIPT_SRC)
		expect(document.body.firstElementChild?.tagName).toBe("NOSCRIPT")
	})

	it("requests the GTM script on /barn/iroko", async () => {
		const router = await renderFahariRoute("/barn/iroko")

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/barn/iroko")
			expect(requestedGtmScripts).toContain(BARN_GTM_SCRIPT_SRC)
		})
		expect(gtmScript()).toHaveAttribute("src", BARN_GTM_SCRIPT_SRC)
	})

	it("does not request the GTM script on a non-Barn route", async () => {
		const router = await renderFahariRoute("/")

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/")
		})
		expect(requestedGtmScripts).toEqual([])
		expect(gtmScript()).not.toBeInTheDocument()
		expect(gtmNoscriptIframe()).not.toBeInTheDocument()
	})

	it("stops requesting GTM after leaving a Barn route", async () => {
		const router = await renderFahariRoute("/barn")

		await waitFor(() => {
			expect(requestedGtmScripts).toContain(BARN_GTM_SCRIPT_SRC)
		})

		await act(async () => {
			await router.navigate({ to: "/" })
		})

		await waitFor(() => {
			expect(router.state.location.pathname).toBe("/")
			expect(gtmScript()).not.toBeInTheDocument()
		})
		expect(gtmNoscriptIframe()).not.toBeInTheDocument()
	})
})
