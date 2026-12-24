import { BarnTagManager } from "@barn/tag-manager/barn-tag-manager.tsx"
import { type ReactNode, useLayoutEffect } from "react"

// Turns Barn tokens on for as long as a Barn page is mounted.
export function BarnTheme({ children }: { children: ReactNode }) {
	useLayoutEffect(() => {
		const root = document.documentElement
		root.classList.add("barn")
		return () => root.classList.remove("barn")
	}, [])

	return (
		<>
			<BarnTagManager />
			{children}
		</>
	)
}
