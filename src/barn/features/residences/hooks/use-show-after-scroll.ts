import { useEffect, useState } from "react"

// Show the sticky bar only after the page has scrolled past 80% of the viewport.
const SHOW_AFTER_VIEWPORT_RATIO = 0.8

export function useShowAfterScroll() {
	const [visible, setVisible] = useState(false)

	useEffect(() => {
		const update = () => {
			setVisible(
				window.scrollY > window.innerHeight * SHOW_AFTER_VIEWPORT_RATIO,
			)
		}

		update()
		window.addEventListener("scroll", update, { passive: true })
		window.addEventListener("resize", update)
		return () => {
			window.removeEventListener("scroll", update)
			window.removeEventListener("resize", update)
		}
	}, [])

	return visible
}
