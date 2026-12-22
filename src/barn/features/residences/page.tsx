import { BARN_CONTACT_EMAIL, residences } from "@barn/data/residence.ts"
import { ComingSoonCard } from "@barn/features/residences/components/coming-soon-card.tsx"
import { Container } from "@barn/features/residences/components/container.tsx"
import { ResidenceCard } from "@barn/features/residences/components/residence-card.tsx"
import { BarnTheme } from "@barn/theme/barn-theme.tsx"
import { Separator } from "@common/components/ui/separator.tsx"

const NAV_LABELS = ["ABOUT", "CONTACT"] as const

export function BarnResidencesPage() {
	const currentYear = new Date().getFullYear()

	return (
		<BarnTheme>
			<div className="barn-page flex min-h-screen w-full flex-col bg-[var(--barn-bg)] text-[var(--barn-ink)]">
				<header className="w-full">
					<Container className="flex h-[72px] items-center justify-between">
						<div className="flex items-center gap-2.5">
							<span
								aria-hidden="true"
								className="size-[18px] shrink-0 bg-[var(--barn-accent)]"
							/>
							<p className="font-[family-name:var(--font-barn-body)] text-sm font-semibold tracking-[2px]">
								THE BARN
							</p>
						</div>
						<nav aria-label="Barn" className="flex items-center gap-9">
							{NAV_LABELS.map((label) => (
								<span
									key={label}
									className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.5px]"
								>
									{label}
								</span>
							))}
						</nav>
					</Container>
				</header>

				<main className="flex w-full flex-1 flex-col">
					<Container
						as="section"
						className="flex flex-col gap-5 pt-8 pb-5 md:pt-20 md:pb-16"
					>
						<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[2px] text-[var(--barn-ink-faint)]">
							RESIDENTIAL RENTALS
						</p>
						<h1 className="max-w-[720px] font-[family-name:var(--font-barn-display)] text-[56px] leading-[1.1] font-normal">
							Quiet living, close to everything.
						</h1>
						<p className="w-full font-[family-name:var(--font-barn-body)] text-base leading-[1.55] text-[var(--barn-ink-soft)]">
							Thoughtfully kept apartments in designed for everyday ease,
							natural light, and a home that feels settled from day one.
						</p>
					</Container>

					<Container
						as="section"
						className="grid grid-cols-1 gap-5 pt-6 pb-8 md:grid-cols-2 md:gap-10 md:pb-20"
						data-testid="barn-listings"
					>
						{residences.map((residence) => (
							<ResidenceCard key={residence.name} residence={residence} />
						))}
						<ComingSoonCard />
					</Container>
				</main>

				<footer className="w-full bg-[var(--barn-dark)] text-[var(--barn-inverse)]">
					<Container className="flex flex-col gap-12 pt-[29px] pb-10 md:pt-[72px]">
						<div className="flex w-full flex-col gap-10 md:flex-row md:gap-20">
							<div className="flex min-w-0 flex-1 flex-col gap-4">
								<p className="font-[family-name:var(--font-barn-body)] text-sm font-semibold tracking-[2px]">
									THE BARN
								</p>
								<p className="max-w-[360px] font-[family-name:var(--font-barn-body)] text-sm leading-[1.55] text-[var(--barn-footer-blurb)]">
									A calm residential brand in Lagos. Thoughtful apartments for
									rent — close to daily life, quiet enough to feel like home.
								</p>
							</div>
							<div className="flex min-w-0 flex-1 flex-col gap-3">
								<p className="font-[family-name:var(--font-barn-caption)] text-[11px] tracking-[1.8px] text-[var(--barn-ink-faint)]">
									CONTACT
								</p>
								<a
									href={`mailto:${BARN_CONTACT_EMAIL}`}
									className="font-[family-name:var(--font-barn-body)] text-sm text-[var(--barn-footer-contact)]"
								>
									{BARN_CONTACT_EMAIL}
								</a>
								<p className="font-[family-name:var(--font-barn-body)] text-sm text-[var(--barn-footer-contact)]">
									somewhere on earth
								</p>
							</div>
						</div>
						<div className="flex w-full flex-col gap-6">
							<Separator className="bg-[var(--barn-footer-rule)]" />
							<div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">
								<p className="font-[family-name:var(--font-barn-caption)] text-xs text-[var(--barn-ink-faint)]">
									© {currentYear} The Barn. All rights reserved.
								</p>
								<p className="font-[family-name:var(--font-barn-caption)] text-xs text-[var(--barn-ink-faint)]">
									Privacy · Terms
								</p>
							</div>
						</div>
					</Container>
				</footer>
			</div>
		</BarnTheme>
	)
}
