import type { Product } from "@common/hooks/use-product-branding.ts"

// One build serves every product. The hostname picks the route tree:
// envoye.co and envoye.localhost stay Envoye; fahari.io and fahari.localhost
// are Fahari, with Barn mounted at /barn. barn.io and barn.localhost serve
// Barn at /. Plain localhost has no product in the host, so it is Envoye.
export function productFromHost(hostname: string): Product {
	const host = hostname.toLowerCase()
	if (
		host === "fahari.io" ||
		host.endsWith(".fahari.io") ||
		host === "fahari.localhost"
	) {
		return "fahari"
	}
	if (
		host === "barn.io" ||
		host.endsWith(".barn.io") ||
		host === "barn.localhost"
	) {
		return "barn"
	}
	return "envoye"
}
