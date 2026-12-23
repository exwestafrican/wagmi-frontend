import { irokoResidence, residenceImages } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"
import { ResidenceDetails } from "@barn/features/residences/components/residence-details.tsx"
import { ResidenceSlideshow } from "@barn/features/residences/components/residence-slideshow.tsx"
import { BarnTheme } from "@barn/theme/barn-theme.tsx"
import { Link } from "@tanstack/react-router"

// Smallest homepage destination for Iroko until a full residence page exists.
export function BarnOaksPage() {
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
					<Container className="flex flex-col items-center gap-5 pt-4 pb-6 text-center md:items-start md:pt-10 md:text-left">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint uppercase">
							{irokoResidence.location}
						</p>
						<h1 className="font-barn-display text-[40px] leading-none font-normal capitalize md:text-[56px]">
							{irokoResidence.name}
						</h1>
						<p className="max-w-[16rem] font-barn-body text-base leading-[1.55] text-barn-ink-soft md:max-w-none">
							{irokoResidence.description}
						</p>
					</Container>
					<ResidenceSlideshow
						images={residenceImages(irokoResidence)}
						name={irokoResidence.name}
					/>
					<ResidenceDetails residence={irokoResidence} />
					<Container className="pt-6 pb-10 text-center md:text-left">
						<Link
							to="/barn"
							className="font-barn-caption text-xs font-medium tracking-[1.5px] text-barn-ink no-underline"
						>
							← ALL RESIDENCES
						</Link>
					</Container>
				</main>
			</div>
		</BarnTheme>
	)
}
