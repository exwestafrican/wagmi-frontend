import type { Residence } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"

export function ResidenceDetails({ residence }: { residence: Residence }) {
	return (
		<section className="w-full border-y border-barn-border">
			<Container className="flex flex-col items-center gap-3 py-6 text-center md:flex-row md:items-baseline md:justify-between md:gap-10 md:text-left">
				<p className="flex max-w-[18rem] flex-col items-center justify-center gap-2 font-barn-caption text-[11px] font-medium tracking-[1px] text-barn-accent uppercase md:max-w-none md:flex-row md:gap-2.5 md:tracking-[1.6px]">
					<span className="inline-block h-px w-8 shrink-0 bg-barn-accent" />
					<span className="text-center md:text-left">
						Shared accommodation — available to rent
					</span>
				</p>
				<p className="max-w-[16rem] font-barn-body text-sm leading-[1.6] text-barn-ink-soft md:max-w-none md:text-right">
					costs below are shown per person
				</p>
			</Container>
			<div className="border-t border-barn-border">
				<Container className="grid grid-cols-2 gap-x-6 gap-y-6 py-6 text-center md:grid-cols-3 md:gap-0 md:py-0 md:text-left">
					<div className="md:border-r md:border-barn-border md:py-5 md:pr-6">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Type
						</p>
						<p className="mt-2 font-barn-body text-[15px] leading-[1.5] text-barn-ink">
							{residence.type}
						</p>
					</div>
					<div className="md:border-r md:border-barn-border md:px-6 md:py-5">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Location
						</p>
						<p className="mt-2 font-barn-body text-[15px] leading-[1.5] text-barn-ink capitalize">
							{residence.location}
						</p>
					</div>
					<div className="col-span-2 md:col-span-1 md:py-5 md:pl-6">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Status
						</p>
						<p className="mt-2 font-barn-body text-[15px] leading-[1.5] text-barn-accent lowercase first-letter:uppercase md:text-barn-ink">
							{residence.status}
						</p>
					</div>
				</Container>
			</div>
		</section>
	)
}
