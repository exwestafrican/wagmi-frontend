import { apiClient } from "@common/lib/api-client.ts"
import { ApiPaths } from "@envoye/constants.ts"
import {
	type Workspace,
	WorkspaceStatus,
} from "@envoye/features/workspace/interface/workspace.interface.ts"
import { teammateFactory } from "@envoye/test/factory/teammate.ts"
import {
	mockWorkspaceAndCurrentTeammate,
	navigateToWorkspacePage,
} from "@envoye/test/helpers/workspace.ts"
import { screen, waitFor, within } from "@testing-library/react"
import userEvent, { type UserEvent } from "@testing-library/user-event"
import { beforeEach, describe, expect, test, vi } from "vitest"

const currentWorkspace = {
	code: "wst001",
	name: "Westp",
	status: WorkspaceStatus.ACTIVE,
}

const myWorkspaces: Workspace[] = [
	{ ...currentWorkspace, memberCount: 5 },
	{
		code: "nwl002",
		name: "Northwind Labs",
		status: WorkspaceStatus.ACTIVE,
		memberCount: 12,
	},
	{
		code: "stc003",
		name: "Studio Collective",
		status: WorkspaceStatus.ACTIVE,
		memberCount: 1,
	},
]

describe("Switch workspace modal", () => {
	let user: UserEvent
	const teammate = teammateFactory.build({ username: "tumise" })

	beforeEach(() => {
		user = userEvent.setup()
	})

	async function openSwitcher() {
		const result = await navigateToWorkspacePage(currentWorkspace, teammate)
		mockWorkspaceAndCurrentTeammate(
			currentWorkspace,
			teammate,
			[],
			myWorkspaces,
		)
		await user.click(
			await screen.findByRole("button", { name: /switch workspace/i }),
		)
		return {
			...result,
			dialog: await screen.findByRole("dialog", { name: /switch workspace/i }),
		}
	}

	test("does not fetch workspaces until the switcher is opened", async () => {
		await navigateToWorkspacePage(currentWorkspace, teammate)
		await screen.findByRole("button", { name: /switch workspace/i })
		expect(apiClient.get).not.toHaveBeenCalledWith(
			ApiPaths.MY_WORKSPACES,
			expect.anything(),
		)
		expect(apiClient.get).not.toHaveBeenCalledWith(ApiPaths.MY_WORKSPACES)
	})

	test("clicking the workspace initial lists my workspaces and marks the current one", async () => {
		const { dialog } = await openSwitcher()

		expect(
			await within(dialog).findByText("Northwind Labs"),
		).toBeInTheDocument()
		expect(within(dialog).getByText("12 members")).toBeInTheDocument()
		expect(within(dialog).getByText("1 member")).toBeInTheDocument()

		const current = within(dialog).getByRole("button", { current: true })
		expect(within(current).getByText("Westp")).toBeInTheDocument()
		expect(within(current).getByText("tumise · You")).toBeInTheDocument()
	})

	test("does not offer search in v1", async () => {
		const { dialog } = await openSwitcher()
		await within(dialog).findByText("Northwind Labs")
		expect(within(dialog).queryByRole("textbox")).not.toBeInTheDocument()
	})

	test("shows loading placeholders until workspaces have loaded", async () => {
		await navigateToWorkspacePage(currentWorkspace, teammate)
		const originalGet = vi.mocked(apiClient.get).getMockImplementation()
		if (!originalGet) throw new Error("Expected the API mock to be configured")
		vi.mocked(apiClient.get).mockImplementation((...args) =>
			args[0] === ApiPaths.MY_WORKSPACES
				? new Promise(() => {})
				: originalGet(...args),
		)
		await user.click(
			await screen.findByRole("button", { name: /switch workspace/i }),
		)
		const dialog = await screen.findByRole("dialog")
		expect(within(dialog).queryByText("Westp")).not.toBeInTheDocument()
		expect(
			within(dialog).queryByRole("button", { current: true }),
		).not.toBeInTheDocument()
	})

	test("shows an empty state when there are no workspaces", async () => {
		await navigateToWorkspacePage(currentWorkspace, teammate)
		mockWorkspaceAndCurrentTeammate(currentWorkspace, teammate, [], [])
		await user.click(
			await screen.findByRole("button", { name: /switch workspace/i }),
		)
		const dialog = await screen.findByRole("dialog")
		expect(
			await within(dialog).findByText("No workspaces available."),
		).toBeInTheDocument()
	})

	test("selecting another workspace opens it and closes the modal", async () => {
		const { dialog, router } = await openSwitcher()

		await user.click(await within(dialog).findByText("Northwind Labs"))

		await waitFor(() => {
			expect(router.state.location.search).toEqual({ code: "nwl002" })
		})
		expect(router.state.location.pathname).toBe("/workspace/directory")
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
	})

	test("selecting the current workspace just closes the modal", async () => {
		const { dialog, navigateSpy } = await openSwitcher()
		navigateSpy.mockClear()

		await user.click(within(dialog).getByRole("button", { current: true }))

		await waitFor(() =>
			expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
		)
		expect(navigateSpy).not.toHaveBeenCalled()
	})
})
