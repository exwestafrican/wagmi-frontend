import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@common/components/ui/dialog.tsx"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function ResidenceSlideshow({
	images,
	name,
	location,
	description,
}: {
	images: string[]
	name: string
	location: string
	description: string
}) {
	const [currentIndex, setCurrentIndex] = useState(0)
	const [viewAllOpen, setViewAllOpen] = useState(false)
	const [readySrc, setReadySrc] = useState<string | null>(null)
	const imageRef = useRef<HTMLImageElement>(null)
	const total = images.length
	const current = images[currentIndex]
	const atStart = currentIndex === 0
	const atEnd = currentIndex === total - 1
	const imageReady = readySrc === current

	useEffect(() => {
		for (const src of [
			images[currentIndex - 1],
			images[currentIndex],
			images[currentIndex + 1],
		]) {
			if (!src) {
				continue
			}
			const image = new Image()
			image.src = src
		}
	}, [currentIndex, images])

	useEffect(() => {
		const image = imageRef.current
		if (image?.complete && image.naturalWidth > 0) {
			setReadySrc(current)
		}
	}, [current])

	function nextIndex() {
		setCurrentIndex((index) => Math.min(index + 1, total - 1))
	}

	function previousIndex() {
		setCurrentIndex((index) => Math.max(index - 1, 0))
	}

	return (
		<div className="flex w-full flex-col">
			<div className="relative h-[calc(100dvh-72px-5.5rem)] w-full overflow-hidden bg-barn-ink">
				<img
					key={current}
					ref={imageRef}
					src={current}
					alt={`${name} ${currentIndex + 1} of ${total}`}
					decoding="async"
					onLoad={() => setReadySrc(current)}
					className={
						imageReady
							? "h-full w-full object-cover"
							: "h-full w-full object-cover opacity-0"
					}
				/>
				{imageReady ? null : (
					<div
						className="absolute inset-0 flex items-center justify-center bg-barn-ink"
						aria-live="polite"
					>
						<p className="font-barn-caption text-xs font-medium tracking-[1.2px] text-barn-inverse/80">
							Loading photograph
						</p>
					</div>
				)}
				<div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-4 py-3 text-barn-inverse">
					<div className="flex items-center gap-3 bg-barn-ink/70 px-2 py-1">
						<p className="font-barn-caption text-xs font-medium tracking-[1.2px]">
							{currentIndex + 1} / {total}
						</p>
						<button
							type="button"
							aria-label="Previous photo"
							disabled={atStart}
							onClick={previousIndex}
							className="inline-flex size-9 cursor-pointer items-center justify-center text-barn-inverse disabled:cursor-default disabled:opacity-40"
						>
							<ChevronLeft aria-hidden="true" className="size-5" />
						</button>
						<button
							type="button"
							aria-label="Next photo"
							disabled={atEnd}
							onClick={nextIndex}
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
				<div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-barn-ink from-40% via-barn-ink/75 to-transparent px-5 pt-24 pb-8 text-barn-inverse md:px-10">
					<p className="font-barn-caption text-[11px] font-medium tracking-[1.8px] text-barn-inverse/80 uppercase">
						{location}
					</p>
					<h1 className="mt-2 max-w-[16rem] font-barn-display text-[40px] leading-none font-normal capitalize md:max-w-xl md:text-[56px]">
						{name}
					</h1>
					<p className="mt-3 max-w-[16rem] font-barn-body text-base leading-[1.55] text-barn-inverse/85 md:max-w-md">
						{description}
					</p>
					<div className="mt-4 flex items-center gap-2">
						{images.map((src, dotIndex) => (
							<button
								key={src}
								type="button"
								aria-label={`Show photo ${dotIndex + 1}`}
								aria-current={dotIndex === currentIndex ? "true" : undefined}
								onClick={() => setCurrentIndex(dotIndex)}
								className={
									dotIndex === currentIndex
										? "h-1.5 w-5 cursor-pointer bg-barn-inverse"
										: "size-1.5 cursor-pointer rounded-full bg-barn-inverse/50"
								}
							/>
						))}
					</div>
				</div>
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
									setCurrentIndex(photoIndex)
									setViewAllOpen(false)
								}}
								className="cursor-pointer overflow-hidden"
							>
								<img
									src={src}
									alt={`${name} ${photoIndex + 1} of ${total}`}
									loading="lazy"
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
