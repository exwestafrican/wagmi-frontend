import { BARN_SIGNUP_URL } from "@barn/data/residence.ts"
import { Button } from "@common/components/ui/button.tsx"
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@common/components/ui/card.tsx"

export function ComingSoonCard() {
	return (
		<Card className="gap-[18px] rounded-none border-0 bg-transparent py-0 text-barn-ink shadow-none">
			<CardHeader className="flex h-[430px] w-full flex-col items-center justify-center gap-4 rounded-none bg-barn-bg-muted p-10 text-center md:h-[795px]">
				<p className="font-barn-caption text-[11px] font-medium tracking-[2px] text-barn-ink-faint">
					THE PIPELINE
				</p>
				<CardTitle className="font-barn-display text-[24px] leading-none font-normal">
					<h2 className="font-[inherit] text-[length:inherit] font-[inherit]">
						More homes on the way
					</h2>
				</CardTitle>
				<CardDescription className="max-w-[320px] font-barn-body text-[13px] leading-[1.6] text-barn-ink-soft md:max-w-[320px]">
					Tell us where and how you want to live. It helps us decide where to go
					next.
				</CardDescription>
				<Button
					asChild
					variant="outline"
					className="h-auto cursor-pointer rounded-none border-barn-ink bg-transparent px-[22px] py-3.5 font-barn-caption text-[11px] font-medium tracking-[1.4px] text-barn-ink shadow-none hover:bg-transparent hover:text-barn-ink"
				>
					<a href={BARN_SIGNUP_URL} target="_blank" rel="noopener noreferrer">
						SIGN UP FOR UPDATES
					</a>
				</Button>
			</CardHeader>
			<CardContent className="flex flex-col gap-[18px] px-0">
				<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint">
					LAGOS
				</p>
				<CardTitle className="font-barn-display text-[28px] leading-none font-normal">
					<h2 className="font-[inherit] text-[length:inherit] font-[inherit]">
						Coming Soon
					</h2>
				</CardTitle>
				<CardDescription className="font-barn-body text-sm text-barn-ink-soft">
					Where should we go next?
				</CardDescription>
			</CardContent>
		</Card>
	)
}
