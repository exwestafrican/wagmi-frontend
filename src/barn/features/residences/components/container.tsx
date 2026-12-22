import { cn } from "@common/lib/utils"
import type { ComponentPropsWithoutRef, ElementType } from "react"

type ContainerProps<T extends ElementType> = {
	as?: T
	className?: string
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">

export function Container<T extends ElementType = "div">({
	as,
	className,
	...props
}: ContainerProps<T>) {
	const Component: ElementType = as ?? "div"

	return (
		<Component
			className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-10", className)}
			{...props}
		/>
	)
}
