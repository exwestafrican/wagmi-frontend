import { BARN_EXPRESS_INTEREST_URL } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"
import { useShowAfterScroll } from "@barn/features/residences/hooks/use-show-after-scroll.ts"
import { Button } from "@common/components/ui/button.tsx"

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
						asChild
						className="h-auto w-full shrink-0 cursor-pointer rounded-none bg-barn-accent px-8 py-3 font-barn-caption text-xs leading-[18px] font-normal tracking-[1.2px] text-barn-inverse uppercase shadow-none hover:bg-barn-accent/90 md:w-auto"
					>
						<a
							href={BARN_EXPRESS_INTEREST_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							Express Interest
						</a>
					</Button>
				</Container>
			</div>
		</>
	)
}
