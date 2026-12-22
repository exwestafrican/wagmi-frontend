import type { ResidenceListing } from "@barn/data/listing.ts"

type ResidenceCardProps = {
	listing: ResidenceListing
}

export function ResidenceCard({ listing }: ResidenceCardProps) {
	return (
		<article className="flex flex-col gap-[18px]">
			<div className="relative h-[430px] w-full overflow-hidden md:h-[795px]">
				<img
					src={listing.coverImageUrl}
					alt={`${listing.name} common room`}
					className="h-full w-full object-cover"
				/>
				<p className="absolute top-4 left-4 bg-[var(--barn-ink)] px-3 py-2 font-[family-name:var(--font-barn-caption)] text-[10px] font-medium tracking-[1.2px] text-[var(--barn-inverse)]">
					{listing.availableLabel}
				</p>
			</div>
			<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.8px] text-[var(--barn-ink-faint)] uppercase">
				{listing.locationLabel}
			</p>
			<h2 className="font-[family-name:var(--font-barn-display)] text-[32px] font-normal capitalize">
				{listing.name}
			</h2>
			<p className="font-[family-name:var(--font-barn-body)] text-sm text-[var(--barn-ink-soft)]">
				{listing.description}
			</p>
			<p className="font-[family-name:var(--font-barn-caption)] text-xs font-medium tracking-[1.5px]">
				VIEW RESIDENCE →
			</p>
		</article>
	)
}
