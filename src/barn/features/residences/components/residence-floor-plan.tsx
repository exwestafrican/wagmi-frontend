import type { Residence } from "@barn/data/residence.ts"
import { Container } from "@barn/features/residences/components/container.tsx"
import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@common/components/ui/dialog.tsx"
import { useState } from "react"

export function ResidenceFloorPlan({ residence }: { residence: Residence }) {
	const [enlarged, setEnlarged] = useState(false)
	const alt = `${residence.name} floor plan and movement paths`

	return (
		<section className="w-full">
			<Container className="py-10 md:py-16">
				<button
					type="button"
					onClick={() => setEnlarged(true)}
					className="block w-full cursor-zoom-in"
					aria-label="Enlarge floor plan"
				>
					<img
						src={residence.floorPlanImageUrl}
						alt={alt}
						className="h-auto w-full"
					/>
				</button>
			</Container>
			<Dialog open={enlarged} onOpenChange={setEnlarged}>
				<DialogContent
					showCloseButton
					className="max-h-[90vh] max-w-[min(1100px,calc(100%-2rem))] overflow-auto rounded-none border-0 bg-barn-bg p-4 pt-12 sm:max-w-[min(1100px,calc(100%-2rem))]"
				>
					<DialogTitle className="sr-only">Floor plan</DialogTitle>
					<div className="overflow-x-auto">
						<img
							src={residence.floorPlanImageUrl}
							alt={alt}
							className="h-auto w-full min-w-[900px] md:min-w-0"
						/>
					</div>
					<p className="font-barn-caption text-xs tracking-[1.2px] text-barn-ink-soft md:hidden">
						Swipe sideways to read the room legend.
					</p>
				</DialogContent>
			</Dialog>
		</section>
	)
}
