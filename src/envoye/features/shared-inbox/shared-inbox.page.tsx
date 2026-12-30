import { useSearch } from "@tanstack/react-router"
import { Mail } from "lucide-react"
import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@common/components/ui/empty.tsx"
import NotFound from "@envoye/features/not-found.tsx"
import { WorkspacePending } from "@envoye/features/workspace/components/workspace-pending.tsx"
import { useSharedInboxes } from "@envoye/features/shared-inbox/api/shared-inboxes.ts"

export function SharedInboxPage() {
	const { code, sharedInboxId } = useSearch({
		from: "/workspace/shared-inbox",
	})
	const { data: sharedInboxes = [], isFetching } = useSharedInboxes(code)
	const inbox = sharedInboxes.find(({ id }) => id === sharedInboxId)

	if (!inbox) return isFetching ? <WorkspacePending /> : <NotFound />

	return (
		<main className="flex min-h-dvh flex-col">
			<header className="flex items-center gap-3 border-b py-3 pr-16 pl-4 md:px-6">
				<div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
					<Mail className="size-4 text-muted-foreground" />
				</div>
				<div className="min-w-0">
					<h1 className="truncate font-semibold">{inbox.name}</h1>
					<p className="truncate text-xs text-muted-foreground">
						{inbox.email}
					</p>
				</div>
			</header>
			<Empty>
				<EmptyHeader className="max-w-md gap-1">
					<EmptyMedia variant="icon">
						<Mail className="size-4 text-muted-foreground" />
					</EmptyMedia>
					<EmptyTitle className="text-sm tracking-normal">
						No conversations yet
					</EmptyTitle>
					<EmptyDescription className="text-[13px] break-words">
						{`Messages to ${inbox.email} will show up here.`}
					</EmptyDescription>
				</EmptyHeader>
			</Empty>
		</main>
	)
}
