import { BarnHomePage } from "@barn/features/home/page.tsx"
import { type AnyRoute, createRoute } from "@tanstack/react-router"

// Mounted on the Fahari host at /barn.
export function createBarnRouteTree(parentRoute: AnyRoute) {
	const barnHomeRoute = createRoute({
		getParentRoute: () => parentRoute,
		staticData: { product: "barn" },
		path: "barn",
		component: BarnHomePage,
		head: () => ({
			meta: [{ title: "The Barn" }],
		}),
	})

	return [barnHomeRoute]
}
