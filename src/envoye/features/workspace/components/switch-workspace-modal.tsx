import { Button } from "@common/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@common/components/ui/dialog"
import { Skeleton } from "@common/components/ui/skeleton"
import { cn } from "@common/lib/utils"
import { useCurrentTeammate } from "@envoye/features/workspace/api/current-teammate.ts"
import { useMyWorkspaces } from "@envoye/features/workspace/api/my-workspaces.ts"
import type { Workspace } from "@envoye/features/workspace/interface/workspace.interface.ts"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { Check } from "lucide-react"

function WorkspaceTile({
	workspace,
	isCurrent,
	username,
	onSelect,
}: {
	workspace: Workspace
	isCurrent: boolean
	username?: string
	onSelect: () => void
}) {
	const subtitle = isCurrent
		? [username, "You"].filter(Boolean).join(" · ")
		: workspace.memberCount === undefined
			? ""
			: `${workspace.memberCount} ${workspace.memberCount === 1 ? "member" : "members"}`

	return (
		<button
			type="button"
			onClick={onSelect}
			aria-current={isCurrent ? "true" : undefined}
			className={cn(
				"relative flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer",
				isCurrent
					? "border-[#7a2e33] bg-[#fbf3f2]"
					: "border-border hover:bg-muted/60",
			)}
		>
			<span
				className={cn(
					"flex size-9 items-center justify-center rounded-md text-sm font-semibold text-white",
					"bg-[#7a2e33]",
				)}
			>
				{workspace.name[0]?.toUpperCase()}
			</span>
			{isCurrent && (
				<Check
					aria-hidden
					className="absolute right-4 top-4 size-4 text-[#7a2e33]"
				/>
			)}
			<span className="flex flex-col gap-1 min-w-0 w-full">
				<span className="text-sm font-semibold break-words">
					{workspace.name}
				</span>
				<span className="text-xs text-muted-foreground truncate">
					{subtitle}
				</span>
			</span>
		</button>
	)
}

export function SwitchWorkspaceModal({
	open,
	onOpenChange,
}: {
	open: boolean
	onOpenChange: (open: boolean) => void
}) {
	const navigate = useNavigate()
	const { code: currentCode } = useSearch({ from: "/workspace" })
	const { data: teammate } = useCurrentTeammate()
	const { data: workspaces, isPending, isError } = useMyWorkspaces(open)

	function handleOpenChange(next: boolean) {
		onOpenChange(next)
	}

	function handleSelect(workspace: Workspace) {
		handleOpenChange(false)
		if (workspace.code === currentCode) return
		navigate({ to: "/workspace/directory", search: { code: workspace.code } })
	}

	function handleCreate() {
		handleOpenChange(false)
		navigate({ to: "/signup" })
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogContent className="sm:max-w-3xl gap-5">
				<DialogHeader>
					<DialogTitle className="self-start text-xl">
						Switch workspace
					</DialogTitle>
					<DialogDescription className="sr-only">
						Pick a workspace to open, or create a new one.
					</DialogDescription>
				</DialogHeader>

				{isPending && (
					<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
						{Array.from({ length: teammate?.workspaceCount ?? 1 }, (_, key) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: Static placeholders have no identity or state.
							<Skeleton key={key} className="h-32 rounded-xl" />
						))}
					</div>
				)}

				{isError && (
					<p className="text-sm text-destructive">
						Couldn't load your workspaces.
					</p>
				)}

				{!isPending && !isError && workspaces?.length === 0 && (
					<p className="text-sm text-muted-foreground">
						No workspaces available.
					</p>
				)}

				{!isPending && !isError && workspaces && workspaces.length > 0 && (
					<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-80 overflow-y-auto">
						{workspaces.map((workspace) => (
							<WorkspaceTile
								key={workspace.code}
								workspace={workspace}
								isCurrent={workspace.code === currentCode}
								username={teammate?.username}
								onSelect={() => handleSelect(workspace)}
							/>
						))}
					</div>
				)}

				<Button
					type="button"
					onClick={handleCreate}
					className="h-11 w-full bg-[#7a2e33] hover:bg-[#692529] text-white cursor-pointer"
				>
					Create workspace
				</Button>
			</DialogContent>
		</Dialog>
	)
}
