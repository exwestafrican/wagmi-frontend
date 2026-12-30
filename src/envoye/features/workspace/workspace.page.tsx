import { Skeleton } from "@common/components/ui/skeleton"
import {
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarTrigger,
} from "@common/components/ui/sidebar.tsx"
import { Sidebar } from "@common/components/ui/sidebar"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@common/components/ui/dropdown-menu"
import {
	AtSign,
	Bell,
	BellDot,
	MessageSquare,
	MoreVertical,
	UserCheck,
	Users,
	MessagesSquare,
	PlusIcon,
} from "lucide-react"
import { Outlet, useNavigate, useSearch } from "@tanstack/react-router"
import { useCurrentWorkspaceTeammate } from "@envoye/features/workspace/api/current-teammate.ts"
import { useWorkspace } from "@envoye/features/workspace/api/workspace.ts"
import type { Workspace } from "@envoye/features/workspace/interface/workspace.interface.ts"
import { useIsMobile } from "@common/hooks/use-mobile.ts"
import { TeammateInviteModal } from "@envoye/features/workspace/invite-teammate.tsx"
import { type ReactNode, useState } from "react"
import { modifyCasing } from "@common/utils/sentence-case.ts"
import { Separator } from "@common/components/ui/separator"
import { cn } from "@common/lib/utils.ts"
import useActivePath from "@common/hooks/use-active-path.ts"
import MainMenuItem from "@envoye/features/workspace/components/main-menu-item.tsx"
import useTeammateInfoRegistry from "@envoye/features/directory/hooks/use-teammate-Info-registry.ts"
import {
	counterpartyTeammates,
	displayCounterParty,
} from "@envoye/features/conversation/utils/participants.ts"
import useTeammateConversations, {
	type ConversationSummary,
	ConversationType,
} from "@envoye/features/conversation/api/list-conversation.ts"
import FallbackAvatar, {
	FakeAvatar,
} from "@envoye/features/directory/component/fallback-avatar.tsx"
import { useEnabledFeature } from "@envoye/features/feature-flag/hooks/use-enabled-feature.ts"
import { FEATURE } from "@envoye/features/feature-flag/const.ts"
import { CreateSharedInboxModal } from "@envoye/features/shared-inbox/components/create-shared-inbox-modal.tsx"
import { SharedInboxSidebar } from "@envoye/features/shared-inbox/components/shared-inbox-sidebar.tsx"

type SideNavWithSeparatorProp = {
	className?: string
	children: ReactNode
}

function Text({
	value,
	casing,
	className,
}: { value?: string; casing?: string; className?: string }) {
	if (value) {
		const modified = modifyCasing(value, casing ?? "regular")
		return <span className={className}>{modified}</span>
	}
	return <Skeleton className="h-4 w-full" />
}

function SideNavGroupWithTopSeparator({
	className,
	children,
}: SideNavWithSeparatorProp) {
	return (
		<>
			<Separator style={{ height: "2px", backgroundColor: "#e5e5e5" }} />
			<SidebarGroup className={cn(className, "px-2", "py-0")}>
				<SidebarGroupContent>{children}</SidebarGroupContent>
			</SidebarGroup>
		</>
	)
}

function WorkspaceAvatar({ workspace }: { workspace: Workspace }) {
	if (workspace.name) {
		return (
			<div className="w-8 h-8 rounded-md flex items-center justify-center text-sm font-semibold bg-[#c15f3c] text-[#333333]">
				{workspace.name[0].toUpperCase()}
			</div>
		)
	}
	return <div className="w-8 h-8 rounded-md bg-neutral-200/70 animate-pulse" />
}

export default function WorkspacePage() {
	const [openTeammateInviteModal, setOpenTeammateInviteModal] = useState(false)
	const [openSharedInboxModal, setOpenSharedInboxModal] = useState(false)

	const { code } = useSearch({ from: "/workspace" })
	const { data: workspaceDataResponse } = useWorkspace(code)
	const { data: teammate } = useCurrentWorkspaceTeammate(code)
	const { isEnabled: canUseSupport } = useEnabledFeature(
		code,
		FEATURE.CAN_USE_SUPPORT,
	)
	const { isEnabled: canUseSharedInbox } = useEnabledFeature(
		code,
		FEATURE.CAN_USE_SHARED_INBOX,
	)
	const { data: privateConversations } = useTeammateConversations(
		code,
		teammate?.id ?? 0,
		ConversationType.PRIVATE,
	)

	const { data: collaborativeConversation } = useTeammateConversations(
		code,
		teammate?.id ?? 0,
		ConversationType.COLLABORATIVE,
	)

	const isMobile = useIsMobile()
	const navigate = useNavigate()
	const isActivePath = useActivePath()
	const registry = useTeammateInfoRegistry(code)

	const workspace = workspaceDataResponse?.data ?? ({} as Workspace)

	const mainMenuItems = [
		{
			id: "directory",
			path: "/workspace/directory",
			icon: Users,
			label: "People",
		},
		{
			id: "activity",
			path: "/workspace/activity",
			icon: Bell,
			label: "Activity",
		},
		{
			id: "conversation",
			path: "/workspace/conversations",
			icon: MessagesSquare,
			label: "Conversations",
		},
	]

	const supportMenuItems = [
		{
			id: "dms",
			path: "/workspace/dms",
			icon: BellDot,
			label: "DMs",
			count: 11,
		},
		{
			id: "assigned",
			path: "/workspace/assigned",
			icon: UserCheck,
			label: "Assigned",
			count: 5,
		},
		{
			id: "mentioned",
			path: "/workspace/mentioned",
			icon: AtSign,
			label: "Mentioned",
			count: 1,
		},
		{
			id: "discussion",
			path: "/workspace/discussion",
			icon: MessageSquare,
			label: "Discussions",
			count: 0,
		},
	]

	const badgeText = (count: number) => (count > 10 ? "10+" : count)
	const conversationRoute = (conversationId: number) =>
		`/workspace/conversation?code=${code}&conversationId=${conversationId}`

	return (
		<div>
			<TeammateInviteModal
				open={openTeammateInviteModal}
				onOpenChange={setOpenTeammateInviteModal}
			/>
			{canUseSharedInbox && (
				<CreateSharedInboxModal
					workspaceCode={code}
					open={openSharedInboxModal}
					onOpenChange={setOpenSharedInboxModal}
				/>
			)}
			<SidebarProvider>
				<Sidebar>
					<SidebarHeader className="p-3">
						<div className="flex items-center justify-between gap-2 min-w-0">
							<div className="text-gray-800 text-sm truncate min-w-0 flex-1">
								<div className="flex items-center gap-2">
									<WorkspaceAvatar workspace={workspace} />
									<div className="flex flex-col gap-0 flex-1">
										<Text
											className="text-sm font-semibold bg-#2d2c28"
											value={workspace.name}
											casing="sentence-case"
										/>
										<Text
											className="text-xs bg-#5a5854"
											value={teammate?.username}
										/>
									</div>
								</div>
							</div>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<button
										aria-label="Workspace menu"
										type="button"
										className="text-gray-600 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md px-1 py-1.5 transition-colors cursor-pointer"
									>
										<MoreVertical size={18} strokeWidth={1.5} />
									</button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="end" className="w-48">
									<DropdownMenuItem
										className="text-xs cursor-pointer"
										onClick={() => setOpenTeammateInviteModal(true)}
									>
										Add Teammate
									</DropdownMenuItem>
									<DropdownMenuItem className="text-xs cursor-pointer">
										End Subscription
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
					</SidebarHeader>
					<SidebarContent>
						<SideNavGroupWithTopSeparator>
							<SidebarMenu className="px-3">
								{mainMenuItems.map((item) => (
									<MainMenuItem
										key={item.id}
										item={item}
										onClick={() =>
											navigate({
												from: "/workspace",
												to: item.path,
												search: { code: code },
											})
										}
									/>
								))}
							</SidebarMenu>
						</SideNavGroupWithTopSeparator>
						{canUseSharedInbox && (
							<SharedInboxSidebar
								workspaceCode={code}
								onCreate={() => setOpenSharedInboxModal(true)}
							/>
						)}
						{canUseSupport && (
							<SideNavGroupWithTopSeparator>
								<SidebarGroupLabel className="sidebar-group-layout">
									support
								</SidebarGroupLabel>
								<SidebarMenu className="px-3">
									{supportMenuItems.map((item) => (
										<SidebarMenuItem key={item.id}>
											<SidebarMenuButton
												className="cursor-pointer"
												size="sm"
												asChild
												onClick={() =>
													navigate({
														from: "/workspace",
														to: item.path,
														search: { code: code },
													})
												}
												isActive={isActivePath(item.path)}
											>
												<div>
													<div className="flex gap-2 items-center text-muted-brown">
														<item.icon className="h-4 w-4" />
														<span>{item.label}</span>
													</div>
													{item.count > 0 && (
														<SidebarMenuBadge>
															<span className="text-xs px-1.5 py-0.5 rounded-full bg-chestnut-brown text-stone-100">
																{badgeText(item.count)}
															</span>
														</SidebarMenuBadge>
													)}
												</div>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SideNavGroupWithTopSeparator>
						)}
						{collaborativeConversation &&
							collaborativeConversation.length > 0 && (
								<SideNavGroupWithTopSeparator>
									<SidebarGroupLabel className="sidebar-group-layout">
										collaborate
									</SidebarGroupLabel>
									<SidebarMenu className="px-3 gap-0">
										{collaborativeConversation.map(
											(conversation: ConversationSummary) => {
												const counterparties = counterpartyTeammates(
													registry,
													conversation,
												)
												const names = displayCounterParty(counterparties)

												const route = conversationRoute(conversation.id)
												return (
													<SidebarMenuItem key={conversation.id}>
														<SidebarMenuButton
															size="sm"
															className="text-muted-brown text-xs cursor-pointer tracking-wide"
															onClick={() =>
																navigate({
																	from: "/workspace",
																	to: "/workspace/conversation",
																	search: {
																		code: code,
																		conversationId: conversation.id,
																	},
																})
															}
															isActive={isActivePath(route)}
														>
															<FakeAvatar
																key={counterparties[0].id}
																size={"xxs"}
																variant={"stone"}
																displayCharacter={counterparties.length.toString()}
															/>
															<span className="truncate">{names}</span>
															<div className="h-2 w-2 rounded-full bg-green-500" />
														</SidebarMenuButton>
													</SidebarMenuItem>
												)
											},
										)}
									</SidebarMenu>
								</SideNavGroupWithTopSeparator>
							)}

						<SideNavGroupWithTopSeparator>
							<SidebarGroupLabel className="sidebar-group-layout">
								<div className="flex flex-row justify-between items-center w-full">
									<div>direct messages </div>
									<button
										type="button"
										aria-label="new-direct-message"
										onClick={() =>
											navigate({
												from: "/workspace",
												to: "/workspace/conversation",
												search: {
													code: code,
													conversationId: 0,
												},
											})
										}
									>
										<PlusIcon className="h-5 w-5 cursor-pointer hover:text-gray-700 hover:bg-gray-200  bg-gray-100  rounded-md transition-colors p-1" />
									</button>
								</div>
							</SidebarGroupLabel>

							<SidebarMenu className="px-3 gap-0">
								{privateConversations?.map(
									(conversation: ConversationSummary) => {
										const counterparties = counterpartyTeammates(
											registry,
											conversation,
										)
										const names = displayCounterParty(counterparties)

										const route = conversationRoute(conversation.id)
										return (
											<SidebarMenuItem key={conversation.id}>
												<SidebarMenuButton
													size="sm"
													className="text-muted-brown text-xs cursor-pointer tracking-wide"
													onClick={() =>
														navigate({
															from: "/workspace",
															to: "/workspace/conversation",
															search: {
																code: code,
																conversationId: conversation.id,
															},
														})
													}
													isActive={isActivePath(route)}
												>
													<FallbackAvatar
														key={counterparties[0].id}
														size={"xxs"}
														variant={"stone"}
														teammate={counterparties[0]}
													/>

													<span className="truncate">{names}</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
										)
									},
								)}
							</SidebarMenu>
						</SideNavGroupWithTopSeparator>
					</SidebarContent>
				</Sidebar>
				<div className="relative min-h-dvh w-full">
					{isMobile && <SidebarTrigger className="fixed top-4 right-4 z-50" />}
					<Outlet />
				</div>
			</SidebarProvider>
		</div>
	)
}
