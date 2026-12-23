import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@common/components/ui/dialog.tsx"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

type ResidenceSlideshowProps = {
	images: string[]
	name: string
}

export function ResidenceSlideshow({ images, name }: ResidenceSlideshowProps) {
	const [index, setIndex] = useState(0)
	const [viewAllOpen, setViewAllOpen] = useState(false)
	const total = images.length
	const current = images[index] ?? images[0]
	const atStart = index === 0
	const atEnd = index === total - 1

	function goTo(nextIndex: number) {
		if (nextIndex < 0 || nextIndex >= total) {
			return
		}
		setIndex(nextIndex)
	}

	if (!current) {
		return null
	}

	return (
		<div className="flex w-full flex-col gap-4">
			<div className="relative w-full overflow-hidden bg-barn-ink">
				<img
					src={current}
					alt={`${name} ${index + 1} of ${total}`}
					className="h-[280px] w-full object-cover md:h-[480px]"
				/>
				<div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-barn-ink/70 px-4 py-3 text-barn-inverse">
					<div className="flex items-center gap-3">
						<p className="font-barn-caption text-xs font-medium tracking-[1.2px]">
							{index + 1} / {total}
						</p>
						<button
							type="button"
							aria-label="Previous photo"
							disabled={atStart}
							onClick={() => goTo(index - 1)}
							className="inline-flex size-9 cursor-pointer items-center justify-center text-barn-inverse disabled:cursor-default disabled:opacity-40"
						>
							<ChevronLeft aria-hidden="true" className="size-5" />
						</button>
						<button
							type="button"
							aria-label="Next photo"
							disabled={atEnd}
							onClick={() => goTo(index + 1)}
							className="inline-flex size-9 cursor-pointer items-center justify-center text-barn-inverse disabled:cursor-default disabled:opacity-40"
						>
							<ChevronRight aria-hidden="true" className="size-5" />
						</button>
					</div>
					<button
						type="button"
						onClick={() => setViewAllOpen(true)}
						className="cursor-pointer bg-barn-inverse px-3 py-2 font-barn-caption text-[11px] font-medium tracking-[1.2px] text-barn-ink"
					>
						VIEW ALL {total}
					</button>
				</div>
			</div>

			<div className="flex items-center justify-center gap-2 md:hidden">
				{images.map((src, dotIndex) => (
					<button
						key={src}
						type="button"
						aria-label={`Show photo ${dotIndex + 1}`}
						aria-current={dotIndex === index ? "true" : undefined}
						onClick={() => goTo(dotIndex)}
						className={
							dotIndex === index
								? "h-1.5 w-5 cursor-pointer bg-barn-ink"
								: "size-1.5 cursor-pointer rounded-full bg-barn-border"
						}
					/>
				))}
			</div>

			<Dialog open={viewAllOpen} onOpenChange={setViewAllOpen}>
				<DialogContent
					showCloseButton
					className="max-h-[90vh] max-w-[min(1100px,calc(100%-2rem))] overflow-y-auto rounded-none border-0 bg-barn-ink p-5 text-barn-inverse sm:max-w-[min(1100px,calc(100%-2rem))]"
				>
					<DialogTitle className="font-barn-display text-[28px] font-normal text-barn-inverse">
						All photographs
					</DialogTitle>
					<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
						{images.map((src, photoIndex) => (
							<button
								key={src}
								type="button"
								onClick={() => {
									setIndex(photoIndex)
									setViewAllOpen(false)
								}}
								className="cursor-pointer overflow-hidden"
							>
								<img
									src={src}
									alt={`${name} ${photoIndex + 1} of ${total}`}
									className="h-[180px] w-full object-cover"
								/>
							</button>
						))}
					</div>
				</DialogContent>
			</Dialog>
		</div>
	)
}
