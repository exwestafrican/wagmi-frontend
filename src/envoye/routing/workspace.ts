import { createRoute, redirect } from "@tanstack/react-router"
import WorkspacePage from "@envoye/features/workspace/workspace.page.tsx"
import { z } from "zod"
import { rootRoute } from "@envoye/routing/root.ts"
import WorkspaceDirectoryPage from "@envoye/features/directory/workspace-directory-page.tsx"
import NotFound from "@envoye/features/not-found.tsx"
import { NewConversationPage } from "@envoye/features/conversation/new-conversation.page.tsx"
import { handleAuthToken } from "@envoye/features/auth/hooks/handle-auth-token.ts"
import { Pages } from "@common/utils/pages"
import { ensureWorkspaceSession } from "@envoye/features/workspace/api/ensure-workspace-session.ts"
import { WorkspacePending } from "@envoye/features/workspace/components/workspace-pending.tsx"
import { chatHistoryQueryOptions } from "@envoye/features/conversation/api/chat-history.ts"
import { featureFlagsQueryOptions } from "@envoye/features/feature-flag/api/feature-flags.ts"
import { FEATURE } from "@envoye/features/feature-flag/const.ts"
import { sharedInboxesQueryOptions } from "@envoye/features/shared-inbox/api/shared-inboxes.ts"
import { SharedInboxPage } from "@envoye/features/shared-inbox/shared-inbox.page.tsx"

export const workspaceLayoutRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "workspace",
	notFoundComponent: NotFound,
	validateSearch: (search) => z.object({ code: z.string() }).parse(search),
	beforeLoad: ({ location }) => {
		handleAuthToken(location, Pages.LOGIN)
	},
	loaderDeps: ({ search: { code } }) => ({ code }),
	loader: async ({ context: { queryClient }, deps: { code } }) => {
		await ensureWorkspaceSession(queryClient, code)
	},
	pendingComponent: WorkspacePending,
	component: WorkspacePage,
})

const workspaceIndexRoute = createRoute({
	getParentRoute: () => workspaceLayoutRoute,
	path: "/",
	beforeLoad: ({ search }) => {
		throw redirect({
			to: "/workspace/directory",
			search: { code: search.code },
		})
	},
})

const workspaceDirectoryRoute = createRoute({
	getParentRoute: () => workspaceLayoutRoute,
	path: "directory",
	component: WorkspaceDirectoryPage,
})

const conversationRoute = createRoute({
	getParentRoute: () => workspaceLayoutRoute,
	path: "conversation",
	validateSearch: (search) =>
		z
			.object({
				conversationId: z.number(),
			})
			.parse(search),
	loaderDeps: ({ search }) => ({
		code: search.code,
		conversationId: search.conversationId,
	}),
	loader: async ({
		context: { queryClient },
		deps: { code, conversationId },
	}) => {
		if (conversationId <= 0) return
		await queryClient.ensureQueryData(
			chatHistoryQueryOptions(code, conversationId),
		)
	},
	pendingComponent: WorkspacePending,
	component: NewConversationPage,
})

const sharedInboxRoute = createRoute({
	getParentRoute: () => workspaceLayoutRoute,
	path: "shared-inbox",
	validateSearch: (search) =>
		z
			.object({
				sharedInboxId: z.number(),
			})
			.parse(search),
	beforeLoad: async ({ context: { queryClient }, search: { code } }) => {
		const enabledFeatures = await queryClient.ensureQueryData(
			featureFlagsQueryOptions(code),
		)
		if (!enabledFeatures.includes(FEATURE.CAN_USE_SHARED_INBOX)) {
			throw redirect({
				to: "/workspace/directory",
				search: { code },
				replace: true,
			})
		}
	},
	loaderDeps: ({ search: { code } }) => ({ code }),
	loader: async ({ context: { queryClient }, deps: { code } }) => {
		await queryClient.ensureQueryData(sharedInboxesQueryOptions(code))
	},
	pendingComponent: WorkspacePending,
	component: SharedInboxPage,
})

export const workspaceRouteTree = workspaceLayoutRoute.addChildren([
	workspaceIndexRoute,
	workspaceDirectoryRoute,
	conversationRoute,
	sharedInboxRoute,
])
