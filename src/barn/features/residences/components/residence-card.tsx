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
		<Card className="gap-[18px] rounded-none border-0 bg-transparent py-0 text-barn-ink shadow-none">
			<div className="relative h-[430px] w-full overflow-hidden md:h-[795px]">
				<img
					src={residence.coverImageUrl}
					alt={`${residence.name} common room`}
					className="h-full w-full object-cover"
				/>
				<Badge className="absolute top-4 left-4 rounded-none border-transparent bg-barn-ink px-3 py-2 font-barn-caption text-[10px] font-medium tracking-[1.2px] text-barn-inverse">
					AVAILABLE TO RENT
				</Badge>
			</div>
			<CardContent className="flex flex-col gap-[18px] px-0">
				<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint uppercase">
					{residence.location}
				</p>
				<CardTitle className="font-barn-display text-[32px] leading-none font-normal capitalize">
					<h2 className="font-[inherit] text-[length:inherit] font-[inherit] capitalize">
						{residence.name}
					</h2>
				</CardTitle>
				<CardDescription className="font-barn-body text-sm text-barn-ink-soft">
					{residence.description}
				</CardDescription>
			</CardContent>
			<CardFooter className="px-0">
				<p className="font-barn-caption text-xs font-medium tracking-[1.5px]">
					VIEW RESIDENCE →
				</p>
			</CardFooter>
		</Card>
	)
}
