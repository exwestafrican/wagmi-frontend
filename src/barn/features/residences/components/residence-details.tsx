import type { Residence, ResidenceStatus } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"

function statusLabel(status: ResidenceStatus): string {
	return status.charAt(0) + status.slice(1).toLowerCase()
}

export function ResidenceDetails({ residence }: { residence: Residence }) {
	return (
		<section className="w-full border-y border-barn-border">
			<Container className="flex flex-col gap-3 py-6 md:flex-row md:items-start md:justify-between md:gap-10">
				<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
					— Shared accommodation — available to rent
				</p>
				<p className="max-w-[280px] font-barn-body text-sm leading-[1.5] text-barn-ink-soft md:text-right">
					costs below are shown per person
				</p>
			</Container>
			<div className="border-t border-barn-border">
				<Container className="grid grid-cols-1 md:grid-cols-3">
					<div className="border-b border-barn-border py-5 md:border-r md:border-b-0 md:pr-6">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Type
						</p>
						<p className="mt-2 font-barn-body text-base text-barn-ink">
							{residence.type}
						</p>
					</div>
					<div className="border-b border-barn-border py-5 md:border-r md:border-b-0 md:px-6">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Location
						</p>
						<p className="mt-2 font-barn-body text-base text-barn-ink capitalize">
							{residence.location}
						</p>
					</div>
					<div className="py-5 md:pl-6">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Status
						</p>
						<p className="mt-2 font-barn-body text-base text-barn-ink">
							{statusLabel(residence.status)}
						</p>
					</div>
				</Container>
			</div>
		</section>
	)
}
