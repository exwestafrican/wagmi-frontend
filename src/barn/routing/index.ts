import { BarnOaksPage } from "@barn/features/residences/oaks-page.tsx"
import { BarnResidencesPage } from "@barn/features/residences/page.tsx"
import { type AnyRoute, createRoute } from "@tanstack/react-router"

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

	const barnOaksRoute = createRoute({
		getParentRoute: () => parentRoute,
		staticData: { product: "barn" },
		path: "barn/oaks",
		component: BarnOaksPage,
		head: () => ({
			meta: [{ title: "The Oaks" }],
		}),
	})

	return [barnHomeRoute, barnOaksRoute]
}
