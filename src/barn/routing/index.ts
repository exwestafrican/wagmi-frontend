import { BarnResidencesPage } from "@barn/features/residences/page.tsx"
import { type AnyRoute, createRoute } from "@tanstack/react-router"

type BarnMount = "fahari-prefix" | "root"

export function createBarnRouteTree(
	parentRoute: AnyRoute,
	mount: BarnMount = "fahari-prefix",
) {
	if (mount === "root") {
		const barnHomeRoute = createRoute({
			getParentRoute: () => parentRoute,
			staticData: { product: "barn" },
			path: "/",
			component: BarnResidencesPage,
			head: () => ({
				meta: [{ title: "The Barn" }],
			}),
		})
		return [barnHomeRoute]
	}

	const barnLayoutRoute = createRoute({
		getParentRoute: () => parentRoute,
		staticData: { product: "barn" },
		path: "barn",
		component: BarnResidencesPage,
		head: () => ({
			meta: [{ title: "The Barn" }],
		}),
	})

	return [barnLayoutRoute]
}
