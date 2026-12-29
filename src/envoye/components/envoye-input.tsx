import type { ComponentProps } from "react"
import { Input } from "@common/components/ui/input.tsx"
import { InputGroup } from "@common/components/ui/input-group.tsx"
import { Textarea } from "@common/components/ui/textarea.tsx"
import { cn } from "@common/lib/utils.ts"

export function EnvoyeInput({
	className,
	...props
}: ComponentProps<typeof Input>) {
	return (
		<Input
			className={cn(
				"h-10 rounded-lg shadow-none focus-visible:border-envoye-accent focus-visible:ring-1 focus-visible:ring-envoye-accent",
				className,
			)}
			{...props}
		/>
	)
}

// Same look for an input with an addon, such as a status icon.
export function EnvoyeInputGroup({
	className,
	...props
}: ComponentProps<typeof InputGroup>) {
	return (
		<InputGroup
			className={cn(
				"h-10 rounded-lg shadow-none has-[[data-slot=input-group-control]:focus-visible]:border-envoye-accent has-[[data-slot=input-group-control]:focus-visible]:ring-1 has-[[data-slot=input-group-control]:focus-visible]:ring-envoye-accent",
				className,
			)}
			{...props}
		/>
	)
}

export function EnvoyeTextarea({
	className,
	...props
}: ComponentProps<typeof Textarea>) {
	return (
		<Textarea
			className={cn(
				"rounded-lg shadow-none focus-visible:border-envoye-accent focus-visible:ring-1 focus-visible:ring-envoye-accent",
				className,
			)}
			{...props}
		/>
	)
}
