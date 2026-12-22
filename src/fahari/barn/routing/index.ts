import { BarnResidencesPage } from "@fahari/barn/features/residences/page.tsx"
import { type AnyRoute, createRoute } from "@tanstack/react-router"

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

	return [barnHomeRoute]
}
