import type { Residence } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@common/components/ui/tooltip.tsx"
import { sum } from "@common/utils/sum.ts"
import { Info } from "lucide-react"
import { useState } from "react"

function formatNaira(amount: number) {
	return `₦${Math.round(amount).toLocaleString("en-US")}`
}

function formatYearlyRentTotal(amount: number) {
	const millions = amount / 1_000_000
	const label = Number.isInteger(millions)
		? String(millions)
		: millions.toFixed(2).replace(/\.?0+$/, "")
	return `₦${label}M`
}

function StatHint({ label, tooltip }: { label: string; tooltip: string }) {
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

export function IrokoDetails({ residence }: { residence: Residence }) {
	const yearlyRentPerPerson = residence.yearlyRent / residence.numberOfPerson
	const monthlyRentPerPerson = yearlyRentPerPerson / 12
	const utilitiesPerPerson =
		sum(residence.monthlyUtilities.map((utility) => utility.amount)) /
		residence.numberOfPerson
	const yearlyCostPerPerson =
		yearlyRentPerPerson + Math.round(utilitiesPerPerson) * 12

	return (
		<section className="w-full">
			<Container className="flex flex-col gap-8 py-10 md:gap-10 md:py-16">
				<div className="flex max-w-[720px] flex-col gap-4">
					<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint uppercase">
						Overview
					</p>
					<h2 className="font-barn-display text-[32px] leading-[1.15] font-normal md:text-[40px]">
						Designed to breathe — and work together.
					</h2>
					<p className="font-barn-body text-base leading-[1.55] text-barn-ink-soft">
						Iroko is an apartment for rent from The Barn in Ogba. The plan is
						built around two ideas: keep the home cool with air, and keep people
						connected in the shared core.
					</p>
				</div>

				<TooltipProvider>
					<div className="grid grid-cols-1 border-y border-barn-border md:grid-cols-2 xl:grid-cols-4">
						<div className="border-b border-barn-border py-6 md:border-r md:pr-6 xl:border-b-0">
							<p className="flex items-center gap-1 font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
								Yearly rent / person
								<StatHint
									label="Yearly rent / person"
									tooltip="We collect this once a year."
								/>
							</p>
							<p className="mt-2 font-barn-display text-[28px] leading-none font-normal md:text-[32px]">
								{formatNaira(yearlyRentPerPerson)}
							</p>
							<p className="mt-2 font-barn-body text-sm leading-[1.55] text-barn-ink-soft">
								{formatNaira(monthlyRentPerPerson)} / mo · share of{" "}
								{formatYearlyRentTotal(residence.yearlyRent)} total annual rent
							</p>
						</div>
						<div className="border-b border-barn-border py-6 md:pl-6 xl:border-r xl:border-b-0 xl:px-6">
							<p className="flex items-center gap-1 font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
								Utilities / person / mo
								<StatHint
									label="Utilities / person / mo"
									tooltip="This is charged monthly."
								/>
							</p>
							<p className="mt-2 font-barn-display text-[28px] leading-none font-normal md:text-[32px]">
								{formatNaira(utilitiesPerPerson)}
							</p>
							<p className="mt-2 font-barn-body text-sm leading-[1.55] text-barn-ink-soft">
								Facility, utility mgmt, water & internet
							</p>
						</div>
						<div className="border-b border-barn-border py-6 md:border-r md:border-b-0 md:pr-6 xl:px-6">
							<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
								Total cost / person / year
							</p>
							<p className="mt-2 font-barn-display text-[28px] leading-none font-normal md:text-[32px]">
								{formatNaira(yearlyCostPerPerson)}
							</p>
							<p className="mt-2 font-barn-body text-sm leading-[1.55] text-barn-ink-soft">
								Rent plus utilities for the year
							</p>
						</div>
						<div className="py-6 md:pl-6">
							<p className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
								Recommended income
							</p>
							<p className="mt-2 font-barn-display text-[28px] leading-none font-normal md:text-[32px]">
								{formatNaira(residence.recommendedIncomeLevel)} / mo
							</p>
							<p className="mt-2 font-barn-body text-sm leading-[1.55] text-barn-ink-soft">
								Comfortable for this share
							</p>
						</div>
					</div>
				</TooltipProvider>

				<div className="flex flex-col gap-8">
					<div className="flex max-w-[720px] flex-col gap-2">
						<h3 className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Airflow
						</h3>
						<p className="font-barn-body text-base leading-[1.55] text-barn-ink-soft">
							An open spine runs from the entrance balcony through living,
							dining, and kitchen, with bedrooms on the perimeter for light and
							cross-breeze. Mesh screens and patterned openings keep rooms
							divided without shutting the air down — so cooling leans on
							ventilation first, air-conditioning second.
						</p>
					</div>
					<div className="flex max-w-[720px] flex-col gap-2">
						<h3 className="font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-ink-faint uppercase">
							Collaborative workspace
						</h3>
						<p className="font-barn-body text-base leading-[1.55] text-barn-ink-soft">
							A conventional dining set is replaced with a bar counter and
							detachable dining units — freer movement, deeper kitchen storage,
							and a shared table that works for meals or laptop days. Private
							rooms stay private; the centre of the home stays communal.
						</p>
					</div>
				</div>
			</Container>
		</section>
	)
}
