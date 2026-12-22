export function ComingSoonCard() {
	return (
		<article className="flex flex-col gap-[18px]">
			<div className="flex h-[430px] w-full flex-col items-center justify-center gap-4 bg-[var(--barn-bg-muted)] p-10 text-center md:h-[795px]">
				<p className="font-[family-name:var(--font-barn-caption)] text-[11px] font-medium tracking-[2px] text-[var(--barn-ink-faint)]">
					THE PIPELINE
				</p>
				<h2 className="font-[family-name:var(--font-barn-display)] text-[28px] font-normal">
					More homes on the way
				</h2>
				<p className="max-w-[320px] font-[family-name:var(--font-barn-body)] text-sm leading-[1.5] text-[var(--barn-ink-soft)] md:max-w-[320px]">
					Sign up to be the first to know about upcoming residences from The
					Barn.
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
	)
}
