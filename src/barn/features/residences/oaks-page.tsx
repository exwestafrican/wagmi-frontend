import { oaksResidence } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"
import { BarnTheme } from "@barn/theme/barn-theme.tsx"
import { Link, useSearch } from "@tanstack/react-router"

// Smallest homepage destination for The Oaks until a full residence page exists.
export function BarnOaksPage() {
	const { code } = useSearch({ strict: false })
	if (code !== "oaks") {
		return (
			<BarnTheme>
				<div className="barn-page flex min-h-screen w-full flex-col bg-barn-bg text-barn-ink">
					<main className="flex w-full flex-1 flex-col">
						<Container className="flex flex-col gap-5 pt-10">
							<h1 className="font-barn-display text-[40px] leading-none font-normal">
								Residence not found
							</h1>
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
					<Container className="flex flex-col gap-5 pt-4 pb-10 md:pt-10">
						<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-ink-faint uppercase">
							{oaksResidence.location}
						</p>
						<h1 className="font-barn-display text-[40px] leading-none font-normal capitalize md:text-[56px]">
							{oaksResidence.name}
						</h1>
						<p className="w-full font-barn-body text-base leading-[1.55] text-barn-ink-soft">
							{oaksResidence.description}
						</p>
						<img
							src={oaksResidence.coverImageUrl}
							alt={`${oaksResidence.name} common room`}
							className="h-[280px] w-full object-cover md:h-[480px]"
						/>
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
