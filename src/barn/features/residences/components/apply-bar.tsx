import { Container } from "@barn/features/residences/components/container.tsx"
import { Button } from "@common/components/ui/button.tsx"
import { useEffect, useState } from "react"

// Show the sticky bar only after the page has scrolled past 80% of the viewport.
const SHOW_AFTER_VIEWPORT_RATIO = 0.8

function useShowAfterScroll() {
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

// Sticky interest control. The spacer keeps page content, including the footer
// and Sign up, able to scroll clear of the fixed bar once it is showing.
export function ApplyBar() {
	const visible = useShowAfterScroll()

	return (
		<>
			<div
				aria-hidden="true"
				className="h-[calc(4.5rem+env(safe-area-inset-bottom,0px))] w-full shrink-0"
			/>
			<div
				className={`fixed inset-x-0 bottom-0 z-40 border-t border-barn-border bg-barn-bg/95 pt-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 ${
					visible ? "translate-y-0" : "translate-y-full"
				}`}
			>
				<Container className="flex flex-col md:flex-row md:items-center md:justify-between md:gap-4">
					<div className="hidden min-w-0 md:block">
						<p className="font-barn-body text-[13px] leading-[1.3] font-normal text-barn-ink">
							Iroko — Ogba, Lagos
						</p>
						<p className="font-barn-body text-[11px] font-normal text-barn-ink-faint">
							Available to rent · 3 private rooms
						</p>
					</div>
					<Button
						type="button"
						className="h-auto w-full shrink-0 rounded-none bg-barn-accent px-8 py-3 font-barn-caption text-xs leading-[18px] font-normal tracking-[1.2px] text-barn-inverse uppercase shadow-none hover:bg-barn-accent/90 md:w-auto"
					>
						Express Interest
					</Button>
				</Container>
			</div>
		</>
	)
}
