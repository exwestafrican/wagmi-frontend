import { irokoResidence, residenceImages } from "@barn/data/residence.ts"
import { ApplyBar } from "@barn/features/residences/components/apply-bar.tsx"
import { Container } from "@barn/features/residences/components/container.tsx"
import { ResidenceDetails } from "@barn/features/residences/components/residence-details.tsx"
import { ResidenceFacilities } from "@barn/features/residences/components/residence-facilities.tsx"
import { ResidenceFloorPlan } from "@barn/features/residences/components/residence-floor-plan.tsx"
import { ResidenceLocation } from "@barn/features/residences/components/residence-location.tsx"
import { ResidenceSlideshow } from "@barn/features/residences/components/residence-slideshow.tsx"
import { BarnTheme } from "@barn/theme/barn-theme.tsx"
import { Link } from "@tanstack/react-router"

// Smallest homepage destination for Iroko until a full residence page exists.
export function BarnOaksPage() {
	const Details = irokoResidence.details

	return (
		<BarnTheme>
			<div className="barn-page flex min-h-screen w-full flex-col bg-barn-bg text-barn-ink">
				<header className="w-full">
					<Container className="flex h-[72px] items-center">
						<Link
							to="/barn"
							className="flex items-center gap-2.5 text-barn-ink no-underline"
						>
							<span
								aria-hidden="true"
								className="size-3 shrink-0 bg-barn-accent"
							/>
							<p className="font-barn-body text-sm font-semibold tracking-[2px]">
								THE BARN
							</p>
						</Link>
					</Container>
				</header>
				<main className="flex w-full flex-1 flex-col">
					<ResidenceSlideshow
						images={residenceImages(irokoResidence)}
						name={irokoResidence.name}
						location={irokoResidence.location}
						description={irokoResidence.description}
					/>
					<ResidenceDetails residence={irokoResidence} />
					<Details residence={irokoResidence} />
					<ResidenceFloorPlan residence={irokoResidence} />
					<ResidenceFacilities residence={irokoResidence} />
					<ResidenceLocation residence={irokoResidence} />
					<Container className="pt-6 pb-10 text-center md:text-left">
						<Link
							to="/barn"
							className="font-barn-caption text-xs font-medium tracking-[1.5px] text-barn-ink no-underline"
						>
							← ALL RESIDENCES
						</Link>
					</Container>
				</main>
				<ApplyBar />
			</div>
		</BarnTheme>
	)
}
