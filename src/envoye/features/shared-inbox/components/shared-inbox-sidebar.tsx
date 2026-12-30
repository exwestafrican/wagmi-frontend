import { useMatch, useNavigate } from "@tanstack/react-router"
import { Mail, PlusIcon } from "lucide-react"
import { Separator } from "@common/components/ui/separator"
import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@common/components/ui/sidebar.tsx"
import { isEmpty } from "@common/utils/is-empty.ts"
import { Permissions } from "@envoye/constants.ts"
import { usePermissions } from "@envoye/features/permission/hooks/use-permissions.ts"
import { useSharedInboxes } from "@envoye/features/shared-inbox/api/shared-inboxes.ts"

export function SharedInboxSidebar({
	workspaceCode,
	onCreate,
}: {
	workspaceCode: string
	onCreate: () => void
}) {
	const navigate = useNavigate()
	const { setOpenMobile } = useSidebar()
	const permissions = usePermissions(workspaceCode)
	const { data: sharedInboxes = [] } = useSharedInboxes(workspaceCode)
	const activeInboxId = useMatch({
		from: "/workspace/shared-inbox",
		shouldThrow: false,
		select: (match) => match.search.sharedInboxId,
	})

	// The backend rejects anyone without this permission.
	const canCreate = permissions.hasPermission(Permissions.MANAGE_CHANNELS)
	if (
		permissions.doesNotHavePermission(Permissions.MANAGE_CHANNELS) &&
		isEmpty(sharedInboxes)
	) {
		return null
	}

	return (
		<>
			<Separator style={{ height: "2px", backgroundColor: "#e5e5e5" }} />
			<SidebarGroup className="px-2 py-0">
				<SidebarGroupContent>
					<SidebarGroupLabel className="sidebar-group-layout">
						<div className="flex flex-row justify-between items-center w-full">
							<div>SHARED INBOXES</div>
							{canCreate && (
								<button
									type="button"
									aria-label="New shared inbox"
									onClick={() => {
										setOpenMobile(false)
										onCreate()
									}}
								>
									<PlusIcon className="h-5 w-5 cursor-pointer hover:text-gray-700 hover:bg-gray-200 bg-gray-100 rounded-md transition-colors p-1" />
								</button>
							)}
						</div>
					</SidebarGroupLabel>
					<SidebarMenu className="px-3 gap-0">
						{sharedInboxes.map((inbox) => (
							<SidebarMenuItem key={inbox.id}>
								<SidebarMenuButton
									size="sm"
									className="text-muted-brown text-xs cursor-pointer tracking-wide"
									title={inbox.email}
									isActive={inbox.id === activeInboxId}
									aria-current={inbox.id === activeInboxId ? "page" : undefined}
									onClick={() => {
										setOpenMobile(false)
										void navigate({
											to: "/workspace/shared-inbox",
											search: { code: workspaceCode, sharedInboxId: inbox.id },
										})
									}}
								>
									<Mail />
									<span className="truncate">{inbox.name}</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						))}
					</SidebarMenu>
				</SidebarGroupContent>
			</SidebarGroup>
		</>
	)
}
