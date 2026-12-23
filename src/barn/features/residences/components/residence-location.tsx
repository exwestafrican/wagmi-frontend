import type { Residence } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"
import { MapPin } from "lucide-react"

export function ResidenceLocation({ residence }: { residence: Residence }) {
	const { locationDetails } = residence

	return (
		<section className="w-full bg-barn-dark text-barn-inverse">
			<Container className="flex flex-col gap-10 py-10 md:flex-row md:items-start md:justify-between md:gap-16 md:py-16">
				<div className="flex max-w-[520px] flex-col gap-4">
					<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint uppercase">
						Location
					</p>
					<h2 className="font-barn-display text-[32px] leading-[1.15] font-normal md:text-[40px]">
						{locationDetails.heading}
					</h2>
					<p className="font-barn-body text-[15px] leading-[1.7] text-barn-footer-blurb">
						{locationDetails.description}
					</p>
					<a
						href={locationDetails.mapUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-fit items-center gap-2 border border-barn-footer-rule px-4 py-2.5 font-barn-caption text-[11px] font-medium tracking-[1.6px] text-barn-inverse uppercase no-underline"
					>
						<MapPin aria-hidden="true" className="size-3.5" />
						View on map
					</a>
				</div>

				<div className="grid w-full grid-cols-2 border border-barn-footer-rule md:w-[420px] md:shrink-0">
					{locationDetails.nearbyPlaces.map((place, index) => (
						<div
							key={place.name}
							className={[
								"px-5 py-6",
								index % 2 === 0 ? "border-r border-barn-footer-rule" : "",
								index < 2 ? "border-b border-barn-footer-rule" : "",
							]
								.filter(Boolean)
								.join(" ")}
						>
							<p className="font-barn-display text-[28px] leading-none font-normal">
								{place.time}
							</p>
							<p className="mt-2 font-barn-body text-sm leading-[1.55] text-barn-footer-blurb">
								{place.name}
							</p>
						</div>
					))}
				</div>
			</Container>
		</section>
	)
}
