import type { Residence } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@common/components/ui/tooltip.tsx"
import { Info } from "lucide-react"
import { useState } from "react"

function formatNaira(amount: number) {
	return `₦${Math.round(amount).toLocaleString("en-US")}`
}

function titleCase(value: string) {
	return value.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
}

function ItemHint({ label, tooltip }: { label: string; tooltip: string }) {
	const [open, setOpen] = useState(false)

	return (
		<Tooltip open={open} onOpenChange={setOpen}>
			<TooltipTrigger asChild>
				<button
					type="button"
					aria-label={`About ${label}`}
					className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center text-barn-ink-faint"
					onClick={(event) => {
						event.preventDefault()
						setOpen(true)
					}}
				>
					<Info aria-hidden="true" className="size-3.5" />
				</button>
			</TooltipTrigger>
			<TooltipContent
				side="top"
				align="start"
				collisionPadding={16}
				className="max-w-[min(18rem,calc(100vw-2rem))] whitespace-normal"
			>
				{tooltip}
			</TooltipContent>
		</Tooltip>
	)
}

function ItemName({ name, tooltip }: { name: string; tooltip?: string }) {
	const label = titleCase(name)

	return (
		<span className="inline-flex items-center gap-1.5">
			<span>{label}</span>
			{tooltip ? <ItemHint label={label} tooltip={tooltip} /> : null}
		</span>
	)
}

export function ResidenceFacilities({ residence }: { residence: Residence }) {
	return (
		<TooltipProvider>
			<section className="w-full">
				<Container className="flex flex-col gap-12 py-10 md:gap-14 md:py-16">
					<div className="flex flex-col gap-6">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint uppercase">
							Facilities & amenities
						</p>
						<table className="w-full border-collapse text-left">
							<thead>
								<tr className="border-b border-barn-border">
									<th className="pb-3 font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
										Facility
									</th>
									<th className="pb-3 text-right font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
										Detail
									</th>
								</tr>
							</thead>
							<tbody>
								{residence.facilityAndAmenities.map((facility) => (
									<tr
										key={facility.name}
										className="border-b border-barn-border"
									>
										<td className="py-4 font-barn-body text-[14px] leading-[21px] text-barn-ink">
											<ItemName
												name={facility.name}
												tooltip={facility.tooltip}
											/>
										</td>
										<td className="py-4 text-right font-barn-body text-[14px] leading-[21px] text-barn-ink-soft">
											Included
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<div className="flex flex-col gap-3">
						<h2 className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint uppercase">
							Monthly utilities
						</h2>
						<p className="font-barn-body text-sm leading-[1.55] text-barn-ink-soft">
							Shared charges, billed per person each month.
						</p>
						<table className="mt-3 w-full border-collapse text-left">
							<thead>
								<tr className="border-b border-barn-border">
									<th className="pb-3 font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
										Facility
									</th>
									<th className="pb-3 text-right font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
										Per person / mo
									</th>
								</tr>
							</thead>
							<tbody>
								{residence.monthlyUtilities.map((utility) => {
									const description = utility.description?.trim()

									return (
										<tr
											key={utility.name}
											className="border-b border-barn-border"
										>
											<td className="py-4 font-barn-body text-[14px] leading-[21px] text-barn-ink">
												<ItemName
													name={utility.name}
													tooltip={utility.tooltip}
												/>
												{description ? (
													<p className="mt-1 font-barn-body text-sm leading-[1.55] text-barn-ink-soft">
														{description}
													</p>
												) : null}
											</td>
											<td className="py-4 text-right font-barn-body text-[14px] leading-[21px] text-barn-ink">
												{formatNaira(utility.amount / residence.numberOfPerson)}
											</td>
										</tr>
									)
								})}
							</tbody>
						</table>
					</div>
				</Container>
			</section>
		</TooltipProvider>
	)
}
