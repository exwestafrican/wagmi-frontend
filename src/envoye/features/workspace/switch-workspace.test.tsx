import { apiClient } from "@common/lib/api-client.ts"
import { ApiPaths } from "@envoye/constants.ts"
import {
	type MyWorkspace,
	WorkspaceStatus,
} from "@envoye/features/workspace/interface/workspace.interface.ts"
import { teammateFactory } from "@envoye/test/factory/teammate.ts"
import {
	mockWorkspaceAndCurrentTeammate,
	navigateToWorkspacePage,
} from "@envoye/test/helpers/workspace.ts"
import { screen, waitFor, within } from "@testing-library/react"
import userEvent, { type UserEvent } from "@testing-library/user-event"
import { beforeEach, describe, expect, test } from "vitest"

const currentWorkspace = {
	code: "wst001",
	name: "Westp",
	status: WorkspaceStatus.ACTIVE,
}

const myWorkspaces: MyWorkspace[] = [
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

	test("search filters workspaces by name", async () => {
		const { dialog } = await openSwitcher()
		await within(dialog).findByText("Northwind Labs")

		await user.type(within(dialog).getByRole("textbox"), "studio")

		expect(within(dialog).getByText("Studio Collective")).toBeInTheDocument()
		expect(within(dialog).queryByText("Northwind Labs")).not.toBeInTheDocument()
	})

	test("shows a message when no workspace matches the search", async () => {
		const { dialog } = await openSwitcher()
		await within(dialog).findByText("Northwind Labs")

		await user.type(within(dialog).getByRole("textbox"), "zzz")

		expect(within(dialog).getByText(/no workspaces match/i)).toBeInTheDocument()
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
