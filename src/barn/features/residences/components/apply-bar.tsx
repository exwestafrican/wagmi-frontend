import { Container } from "@barn/features/residences/components/container.tsx"
import { Button } from "@common/components/ui/button.tsx"

// Sticky apply control. The spacer keeps page content, including the footer
// and Sign up, able to scroll clear of the fixed bar.
export function ApplyBar() {
	return (
		<>
			<div
				aria-hidden="true"
				className="h-[calc(4.75rem+env(safe-area-inset-bottom,0px))] w-full shrink-0 md:h-[calc(5.25rem+env(safe-area-inset-bottom,0px))]"
			/>
			<div className="fixed inset-x-0 bottom-0 z-40 border-t border-barn-border bg-barn-bg pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
				<Container className="flex justify-stretch md:justify-end">
					<Button
						type="button"
						className="h-12 w-full rounded-none bg-barn-accent font-barn-caption text-[13px] font-medium tracking-[1.6px] text-barn-inverse shadow-none hover:bg-barn-accent/90 md:h-12 md:w-auto md:min-w-[160px] md:px-10"
					>
						Apply
					</Button>
				</Container>
			</div>
		</>
	)
}
