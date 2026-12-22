import { BarnOaksPage } from "@barn/features/residences/oaks-page.tsx"
import { BarnResidencesPage } from "@barn/features/residences/page.tsx"
import { type AnyRoute, createRoute, redirect } from "@tanstack/react-router"
import { z } from "zod"

// Mounted on the Fahari host at /barn.
export function createBarnRouteTree(parentRoute: AnyRoute) {
	const barnHomeRoute = createRoute({
		getParentRoute: () => parentRoute,
		staticData: { product: "barn" },
		path: "barn",
		component: BarnResidencesPage,
		head: () => ({
			meta: [{ title: "The Barn" }],
		}),
	})

	const barnViewRoute = createRoute({
		getParentRoute: () => parentRoute,
		staticData: { product: "barn" },
		path: "barn/view",
		validateSearch: z.object({
			code: z.string(),
		}),
		component: BarnOaksPage,
		head: () => ({
			meta: [{ title: "The Oaks" }],
		}),
	})

	const barnOaksRedirectRoute = createRoute({
		getParentRoute: () => parentRoute,
		staticData: { product: "barn" },
		path: "barn/oaks",
		beforeLoad: () => {
			throw redirect({
				to: "/barn/view",
				search: { code: "oaks" },
				replace: true,
			})
		},
	})

	return [barnHomeRoute, barnViewRoute, barnOaksRedirectRoute]
}
