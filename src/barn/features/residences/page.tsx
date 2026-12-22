import { oaksListing } from "@barn/data/listing.ts"
import { BARN_CONTACT_EMAIL } from "@barn/data/residence.ts"
import { BarnTheme } from "@barn/theme/barn-theme.tsx"

const NAV_LABELS = ["ABOUT", "CONTACT"] as const

export function BarnResidencesPage() {
	return (
		<BarnTheme>
			<div className="barn-page flex min-h-screen w-full flex-col bg-[var(--barn-bg)] text-[var(--barn-ink)]">
				<header className="flex h-[72px] w-full items-center justify-between px-5 md:px-16">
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
				</header>

				<main className="flex w-full flex-1 flex-col">
					<section className="flex w-full flex-col gap-5 px-5 pt-8 pb-5 md:px-16 md:pt-20 md:pb-16">
						<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[2px] text-[var(--barn-ink-faint)]">
							RESIDENTIAL RENTALS
						</p>
						<h1 className="max-w-[720px] font-[family-name:var(--font-barn-display)] text-[56px] leading-[1.1] font-normal">
							Quiet living, close to everything.
						</h1>
						<p className="max-w-[560px] font-[family-name:var(--font-barn-body)] text-base leading-[1.55] text-[var(--barn-ink-soft)]">
							Thoughtfully kept apartments in Ogba — designed for everyday ease,
							natural light, and a home that feels settled from day one.
						</p>
					</section>

					<section className="grid w-full grid-cols-1 gap-5 px-5 pt-6 pb-8 md:grid-cols-2 md:gap-10 md:px-16 md:pb-20">
						<article className="flex flex-col gap-[18px]">
							<div className="relative h-[430px] w-full overflow-hidden md:h-[795px]">
								<img
									src={oaksListing.coverImageUrl}
									alt={`${oaksListing.name} common room`}
									className="h-full w-full object-cover"
								/>
								<p className="absolute top-4 left-4 bg-[var(--barn-ink)] px-3 py-2 font-[family-name:var(--font-barn-caption)] text-[10px] font-medium tracking-[1.2px] text-[var(--barn-inverse)]">
									{oaksListing.availableLabel}
								</p>
							</div>
							<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.8px] text-[var(--barn-ink-faint)] uppercase">
								{oaksListing.locationLabel}
							</p>
							<h2 className="font-[family-name:var(--font-barn-display)] text-[32px] font-normal capitalize">
								{oaksListing.name}
							</h2>
							<p className="font-[family-name:var(--font-barn-body)] text-sm text-[var(--barn-ink-soft)]">
								{oaksListing.description}
							</p>
							<p className="font-[family-name:var(--font-barn-caption)] text-xs font-medium tracking-[1.5px]">
								VIEW RESIDENCE →
							</p>
						</article>

						<article className="flex flex-col gap-[18px]">
							<div className="flex h-[430px] w-full flex-col items-center justify-center gap-4 bg-[var(--barn-bg-muted)] p-10 text-center md:h-[795px]">
								<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[2px] text-[var(--barn-ink-faint)]">
									THE PIPELINE
								</p>
								<h2 className="font-[family-name:var(--font-barn-display)] text-[28px] font-normal">
									More homes on the way
								</h2>
								<p className="max-w-[320px] font-[family-name:var(--font-barn-body)] text-sm leading-[1.5] text-[var(--barn-ink-soft)] md:max-w-[320px]">
									Sign up to be the first to know about upcoming residences from
									The Barn.
								</p>
								<button
									type="button"
									className="border border-[var(--barn-ink)] px-[22px] py-3.5 font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.4px]"
								>
									SIGN UP FOR UPDATES
								</button>
							</div>
							<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[1.8px] text-[var(--barn-ink-faint)]">
								LAGOS & BEYOND
							</p>
							<h2 className="font-[family-name:var(--font-barn-display)] text-[32px] font-normal">
								Coming Soon
							</h2>
							<p className="font-[family-name:var(--font-barn-body)] text-sm text-[var(--barn-ink-soft)]">
								New residences launching soon — details to follow.
							</p>
						</article>
					</section>
				</main>

				<footer className="flex w-full flex-col gap-12 bg-[var(--barn-dark)] px-5 pt-[29px] pb-10 text-[var(--barn-inverse)] md:px-16 md:pt-[72px]">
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
								Ogba, Ikeja, Lagos, Nigeria
							</p>
						</div>
					</div>
					<div className="flex w-full flex-col gap-3 border-t border-[var(--barn-footer-rule)] pt-6 md:flex-row md:items-center md:justify-between">
						<p className="font-[family-name:var(--font-barn-caption)] text-xs text-[var(--barn-ink-faint)]">
							© 2026 The Barn. All rights reserved.
						</p>
						<p className="font-[family-name:var(--font-barn-caption)] text-xs text-[var(--barn-ink-faint)]">
							Privacy · Terms
						</p>
					</div>
				</footer>
			</div>
		</BarnTheme>
	)
}
