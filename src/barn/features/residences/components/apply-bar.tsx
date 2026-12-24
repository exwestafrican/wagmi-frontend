import { Container } from "@barn/features/residences/components/container.tsx"
import { Button } from "@common/components/ui/button.tsx"

// Sticky interest control. The spacer keeps page content, including the footer
// and Sign up, able to scroll clear of the fixed bar.
export function ApplyBar() {
	return (
		<>
			<div
				aria-hidden="true"
				className="h-[calc(4.75rem+env(safe-area-inset-bottom,0px))] w-full shrink-0 md:h-[calc(5.5rem+env(safe-area-inset-bottom,0px))]"
			/>
			<div className="fixed inset-x-0 bottom-0 z-40 border-t border-barn-border bg-barn-bg pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
				<Container className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
					<div className="hidden min-w-0 md:block">
						<p className="font-barn-body text-sm font-semibold text-barn-ink">
							Iroko — Ogba, Lagos
						</p>
						<p className="font-barn-body text-[13px] leading-[1.4] text-barn-ink-soft">
							Available to rent · 3 private rooms
						</p>
					</div>
					<Button
						type="button"
						className="h-12 w-full shrink-0 rounded-none bg-barn-accent font-barn-caption text-[13px] font-medium tracking-[1.6px] text-barn-inverse shadow-none hover:bg-barn-accent/90 md:h-12 md:w-auto md:px-8"
					>
						Express Interest
					</Button>
				</Container>
			</div>
		</>
	)
}
