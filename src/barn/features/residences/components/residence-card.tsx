import type { Residence } from "@barn/data/residence.ts"
import { Badge } from "@common/components/ui/badge.tsx"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardTitle,
} from "@common/components/ui/card.tsx"

type ResidenceCardProps = {
	residence: Residence
}

export function ResidenceCard({ residence }: ResidenceCardProps) {
	return (
		<Card className="gap-[18px] rounded-none border-0 bg-transparent py-0 text-[var(--barn-ink)] shadow-none">
			<div className="relative h-[430px] w-full overflow-hidden md:h-[795px]">
				<img
					src={residence.coverImageUrl}
					alt={`${residence.name} common room`}
					className="h-full w-full object-cover"
				/>
				<Badge className="absolute top-4 left-4 rounded-none border-transparent bg-[var(--barn-ink)] px-3 py-2 font-[family-name:var(--font-barn-caption)] text-[10px] font-medium tracking-[1.2px] text-[var(--barn-inverse)]">
					AVAILABLE TO RENT
				</Badge>
			</div>
			<CardContent className="flex flex-col gap-[18px] px-0">
				<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.8px] text-[var(--barn-ink-faint)] uppercase">
					{residence.location}
				</p>
				<CardTitle className="font-[family-name:var(--font-barn-display)] text-[32px] leading-none font-normal capitalize">
					<h2 className="font-[inherit] text-[length:inherit] font-[inherit] capitalize">
						{residence.name}
					</h2>
				</CardTitle>
				<CardDescription className="font-[family-name:var(--font-barn-body)] text-sm text-[var(--barn-ink-soft)]">
					{residence.description}
				</CardDescription>
			</CardContent>
			<CardFooter className="px-0">
				<p className="font-[family-name:var(--font-barn-caption)] text-xs font-medium tracking-[1.5px]">
					VIEW RESIDENCE →
				</p>
			</CardFooter>
		</Card>
	)
}
