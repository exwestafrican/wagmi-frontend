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
		<Card className="gap-[18px] rounded-none border-0 bg-transparent py-0 text-[var(--barn-ink)] shadow-none">
			<CardHeader className="flex h-[430px] w-full flex-col items-center justify-center gap-4 rounded-none bg-[var(--barn-bg-muted)] p-10 text-center md:h-[795px]">
				<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[2px] text-[var(--barn-ink-faint)]">
					THE PIPELINE
				</p>
				<CardTitle className="font-[family-name:var(--font-barn-display)] text-[28px] leading-none font-normal">
					<h2 className="font-[inherit] text-[length:inherit] font-[inherit]">
						More homes on the way
					</h2>
				</CardTitle>
				<CardDescription className="max-w-[320px] font-[family-name:var(--font-barn-body)] text-sm leading-[1.5] text-[var(--barn-ink-soft)] md:max-w-[320px]">
					Sign up to be the first to know about upcoming residences from The
					Barn.
				</CardDescription>
				<Button
					type="button"
					variant="outline"
					className="h-auto rounded-none border-[var(--barn-ink)] bg-transparent px-[22px] py-3.5 font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.4px] text-[var(--barn-ink)] shadow-none hover:bg-transparent hover:text-[var(--barn-ink)]"
				>
					SIGN UP FOR UPDATES
				</Button>
			</CardHeader>
			<CardContent className="flex flex-col gap-[18px] px-0">
				<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.8px] text-[var(--barn-ink-faint)]">
					LAGOS & BEYOND
				</p>
				<CardTitle className="font-[family-name:var(--font-barn-display)] text-[32px] leading-none font-normal">
					<h2 className="font-[inherit] text-[length:inherit] font-[inherit]">
						Coming Soon
					</h2>
				</CardTitle>
				<CardDescription className="font-[family-name:var(--font-barn-body)] text-sm text-[var(--barn-ink-soft)]">
					New residences launching soon — details to follow.
				</CardDescription>
			</CardContent>
		</Card>
	)
}
