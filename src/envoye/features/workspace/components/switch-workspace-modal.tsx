import { Button } from "@common/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@common/components/ui/dialog"
import { Input } from "@common/components/ui/input"
import { Skeleton } from "@common/components/ui/skeleton"
import { cn } from "@common/lib/utils"
import { useMyWorkspaces } from "@envoye/features/workspace/api/my-workspaces.ts"
import type { MyWorkspace } from "@envoye/features/workspace/interface/workspace.interface.ts"
import { useNavigate } from "@tanstack/react-router"
import { Check, Search } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"

// Same workspace always gets the same colour.
const TILE_COLOURS = [
	"bg-[#7a2e33]",
	"bg-[#2f4fd8]",
	"bg-[#2f6b3a]",
	"bg-[#9a3b24]",
	"bg-[#5b3f8c]",
	"bg-[#1f6f78]",
]

function tileColour(code: string) {
	let hash = 0
	for (const char of code) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
	return TILE_COLOURS[hash % TILE_COLOURS.length]
}

function WorkspaceTile({
	workspace,
	isCurrent,
	username,
	onSelect,
}: {
	workspace: MyWorkspace
	isCurrent: boolean
	username?: string
	onSelect: () => void
}) {
	const { t } = useTranslation("workspace")
	const subtitle = isCurrent
		? [username, t("switchWorkspace.you")].filter(Boolean).join(" · ")
		: t("switchWorkspace.members", { count: workspace.memberCount })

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
					tileColour(workspace.code),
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
	currentCode,
	username,
}: {
	open: boolean
	onOpenChange: (open: boolean) => void
	currentCode: string
	username?: string
}) {
	const { t } = useTranslation("workspace")
	const navigate = useNavigate()
	const [query, setQuery] = useState("")
	const { data: workspaces, isPending, isError } = useMyWorkspaces(open)

	const trimmed = query.trim().toLowerCase()
	const visible = (workspaces ?? []).filter((workspace) =>
		workspace.name.toLowerCase().includes(trimmed),
	)

	function handleOpenChange(next: boolean) {
		if (!next) setQuery("")
		onOpenChange(next)
	}

	function handleSelect(workspace: MyWorkspace) {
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
						{t("switchWorkspace.title")}
					</DialogTitle>
					<DialogDescription className="sr-only">
						{t("switchWorkspace.description")}
					</DialogDescription>
				</DialogHeader>

				<div className="relative">
					<Search
						aria-hidden
						className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder={t("switchWorkspace.search")}
						aria-label={t("switchWorkspace.search")}
						className="h-11 pl-9 bg-muted/50 border-transparent"
					/>
				</div>

				{isPending && (
					<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
						{[0, 1, 2, 3].map((key) => (
							<Skeleton key={key} className="h-32 rounded-xl" />
						))}
					</div>
				)}

				{isError && (
					<p className="text-sm text-destructive">
						{t("switchWorkspace.loadError")}
					</p>
				)}

				{!isPending && !isError && visible.length === 0 && (
					<p className="text-sm text-muted-foreground">
						{t("switchWorkspace.noResults", { query: query.trim() })}
					</p>
				)}

				{visible.length > 0 && (
					<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-80 overflow-y-auto">
						{visible.map((workspace) => (
							<WorkspaceTile
								key={workspace.code}
								workspace={workspace}
								isCurrent={workspace.code === currentCode}
								username={username}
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
					{t("switchWorkspace.create")}
				</Button>
			</DialogContent>
		</Dialog>
	)
}
