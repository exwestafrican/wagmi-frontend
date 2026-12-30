import { apiClient } from "@common/lib/api-client.ts"
import { mockGetUrls, mockPostUrls } from "@common/test/helpers/mocks.ts"
import { ApiPaths, Permissions } from "@envoye/constants.ts"
import { FEATURE } from "@envoye/features/feature-flag/const.ts"
import { sharedInboxesQueryKey } from "@envoye/features/shared-inbox/api/shared-inboxes.ts"
import type { SharedInbox } from "@envoye/features/shared-inbox/interface/shared-inbox.ts"
import { sharedInboxFactory } from "@envoye/test/factory/shared-inbox.ts"
import { teammateFactory } from "@envoye/test/factory/teammate.ts"
import { workspaceFactory } from "@envoye/test/factory/workspace.ts"
import { navigateToTestPage } from "@envoye/test/helpers/navigate.tsx"
import { act, screen, waitFor, within } from "@testing-library/react"
import userEvent, { type UserEvent } from "@testing-library/user-event"
import { HttpStatusCode } from "axios"
import { beforeEach, describe, expect, test, vi } from "vitest"

const koboMart = workspaceFactory.build({ name: "Kobo Mart" })
const admin = teammateFactory.build({ username: "laura" })
const supportInbox = sharedInboxFactory.build({
	workspaceCode: koboMart.code,
	name: "Support",
	email: "support@kobomart.com",
	createdById: admin.id,
})
const billingInbox = sharedInboxFactory.build({
	workspaceCode: koboMart.code,
	name: "Billing",
	email: "billing@kobomart.com",
	createdById: admin.id,
})

function mockWorkspace({
	features = [FEATURE.CAN_USE_SHARED_INBOX],
	permissions = [Permissions.MANAGE_CHANNELS],
	sharedInboxes = [],
}: {
	features?: string[]
	permissions?: string[]
	sharedInboxes?: SharedInbox[]
} = {}) {
	mockGetUrls({ isAuthenticated: true })
		.url(ApiPaths.WORKSPACE)
		.respond(koboMart)
		.url(ApiPaths.CURRENT_TEAMMATE)
		.respond(admin)
		.url(ApiPaths.ACTIVE_TEAMMATES)
		.respond([admin])
		.url(ApiPaths.FEATURE_FLAGS_ENABLED)
		.respond(features)
		.url(ApiPaths.CONVERSATIONS)
		.respond([])
		.url(ApiPaths.PERMISSIONS)
		.respond(permissions)
		.url(ApiPaths.SHARED_INBOXES)
		.respond(sharedInboxes)
		.apply()
}

function openDirectory() {
	return act(() =>
		navigateToTestPage({
			to: "/workspace/directory",
			search: { code: koboMart.code },
		}),
	)
}

function openSharedInbox(sharedInboxId: number) {
	return act(() =>
		navigateToTestPage({
			to: "/workspace/shared-inbox",
			search: { code: koboMart.code, sharedInboxId },
		}),
	)
}

describe("Shared inbox", () => {
	let user: UserEvent

	beforeEach(() => {
		user = userEvent.setup({ delay: null })
	})

	async function enter(input: HTMLElement, value: string) {
		await user.click(input)
		await user.paste(value)
	}

	async function openCreateModal() {
		await user.click(
			await screen.findByRole("button", { name: "New shared inbox" }),
		)
		return within(screen.getByRole("dialog", { name: "New shared inbox" }))
	}

	async function fillForm(name: string, email: string) {
		const modal = await openCreateModal()
		await enter(modal.getByLabelText("Name"), name)
		await enter(modal.getByLabelText("Email"), email)
		return modal
	}

	test("hides shared inboxes when the feature flag is off", async () => {
		mockWorkspace({ features: [], sharedInboxes: [supportInbox] })
		await openDirectory()

		expect(await screen.findByText("laura")).toBeInTheDocument()
		expect(screen.queryByText("SHARED INBOXES")).not.toBeInTheDocument()
		expect(apiClient.get).not.toHaveBeenCalledWith(
			ApiPaths.SHARED_INBOXES,
			expect.anything(),
		)
	})

	test("redirects away from a shared inbox when the feature flag is off", async () => {
		mockWorkspace({ features: [], sharedInboxes: [supportInbox] })
		const { router } = await openSharedInbox(supportInbox.id)

		expect(await screen.findByText("laura")).toBeInTheDocument()
		expect(router.state.location.pathname).toBe("/workspace/directory")
		expect(screen.queryByText("No conversations yet")).not.toBeInTheDocument()
	})

	test("lists the workspace's shared inboxes and opens one", async () => {
		mockWorkspace({ sharedInboxes: [supportInbox, billingInbox] })
		await openDirectory()

		const billing = await screen.findByRole("button", { name: "Billing" })
		expect(apiClient.get).toHaveBeenCalledWith(ApiPaths.SHARED_INBOXES, {
			params: { workspaceCode: koboMart.code },
		})
		await user.click(billing)

		expect(
			await screen.findByText(
				"Messages to billing@kobomart.com will show up here.",
			),
		).toBeInTheDocument()
		expect(billing).toHaveAttribute("aria-current", "page")
		expect(screen.getByRole("button", { name: "Support" })).not.toHaveAttribute(
			"aria-current",
		)
	})

	test("opens a shared inbox directly from its URL", async () => {
		mockWorkspace({ sharedInboxes: [supportInbox] })
		await openSharedInbox(supportInbox.id)

		expect(
			await screen.findByRole("heading", { name: "Support" }),
		).toBeInTheDocument()
	})

	test("shows not found for an unknown shared inbox", async () => {
		mockWorkspace({ sharedInboxes: [supportInbox] })
		await openSharedInbox(billingInbox.id)

		expect(await screen.findByText("Seems you're lost....")).toBeInTheDocument()
	})

	test("hides shared inboxes when the teammate cannot manage channels and the workspace has none", async () => {
		mockWorkspace({ permissions: [], sharedInboxes: [] })
		await openDirectory()

		expect(await screen.findByText("laura")).toBeInTheDocument()
		expect(screen.queryByText("SHARED INBOXES")).not.toBeInTheDocument()
		expect(
			screen.queryByRole("button", { name: "New shared inbox" }),
		).not.toBeInTheDocument()
	})

	test("lets teammates who cannot manage channels see inboxes without creating them", async () => {
		mockWorkspace({ permissions: [], sharedInboxes: [supportInbox] })
		await openDirectory()

		expect(
			await screen.findByRole("button", { name: "Support" }),
		).toBeInTheDocument()
		expect(
			screen.queryByRole("button", { name: "New shared inbox" }),
		).not.toBeInTheDocument()
	})

	test("enables Create inbox only once both fields are valid", async () => {
		mockWorkspace()
		await openDirectory()
		const modal = await openCreateModal()

		expect(
			modal.getByText(
				"Name the inbox and set the email address customers will write to.",
			),
		).toBeInTheDocument()
		const name = modal.getByPlaceholderText("e.g. Billing")
		const email = modal.getByPlaceholderText("billing@company.com")
		const create = modal.getByRole("button", { name: "Create inbox" })

		expect(name).toHaveFocus()
		expect(create).toBeDisabled()
		await enter(name, "Billing")
		expect(create).toBeDisabled()
		await enter(email, "billing@kobomart.com")
		await waitFor(() => expect(create).toBeEnabled())
		await user.clear(name)
		await user.type(name, "   ")
		await waitFor(() => expect(create).toBeDisabled())
	})

	test("Cancel closes the modal and clears the form", async () => {
		mockWorkspace()
		await openDirectory()
		const modal = await fillForm("Billing", "billing@kobomart.com")

		await user.click(modal.getByRole("button", { name: "Cancel" }))
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
		expect(apiClient.post).not.toHaveBeenCalled()

		const reopened = await openCreateModal()
		expect(reopened.getByLabelText("Name")).toHaveValue("")
		expect(reopened.getByLabelText("Email")).toHaveValue("")
	})

	test("creates an inbox, adds it to the sidebar and opens it", async () => {
		mockWorkspace({ sharedInboxes: [supportInbox] })
		vi.mocked(apiClient.post).mockImplementation(async () => {
			mockWorkspace({ sharedInboxes: [supportInbox, billingInbox] })
			return { data: billingInbox }
		})
		await openDirectory()
		const modal = await fillForm(" Billing ", "Billing@KoboMart.com")

		await user.click(modal.getByRole("button", { name: "Create inbox" }))

		expect(await screen.findByText("No conversations yet")).toBeInTheDocument()
		expect(
			screen.getByText("Messages to billing@kobomart.com will show up here."),
		).toBeInTheDocument()
		expect(apiClient.post).toHaveBeenCalledWith(ApiPaths.SHARED_INBOXES, {
			workspaceCode: koboMart.code,
			email: "billing@kobomart.com",
			name: "Billing",
		})
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
		expect(screen.getByRole("button", { name: "Billing" })).toHaveAttribute(
			"aria-current",
			"page",
		)
	})

	test("keeps the create modal open until the shared inbox list reloads", async () => {
		mockWorkspace({ sharedInboxes: [supportInbox] })
		let finishListReload: (inboxes: SharedInbox[]) => void = () => {}
		const listReload = new Promise<SharedInbox[]>((resolve) => {
			finishListReload = resolve
		})
		vi.mocked(apiClient.post).mockImplementation(async () => {
			const respond = vi.mocked(apiClient.get).getMockImplementation()
			vi.mocked(apiClient.get).mockImplementation((url, config) => {
				if (url === ApiPaths.SHARED_INBOXES) {
					return listReload.then((data) => ({ data }))
				}
				if (!respond) {
					return Promise.reject(new Error(`Unexpected GET ${url}`))
				}
				return respond(url, config)
			})
			return { data: billingInbox }
		})
		const { queryClient } = await openDirectory()
		await screen.findByRole("button", { name: "Support" })
		const listLoadsBeforeCreate = vi
			.mocked(apiClient.get)
			.mock.calls.filter(([url]) => url === ApiPaths.SHARED_INBOXES).length
		const invalidateQueries = vi.spyOn(queryClient, "invalidateQueries")
		const modal = await fillForm("Billing", "billing@kobomart.com")

		await user.click(modal.getByRole("button", { name: "Create inbox" }))

		await waitFor(() =>
			expect(
				vi
					.mocked(apiClient.get)
					.mock.calls.filter(([url]) => url === ApiPaths.SHARED_INBOXES).length,
			).toBeGreaterThan(listLoadsBeforeCreate),
		)
		expect(
			screen.getByRole("dialog", { name: "New shared inbox" }),
		).toBeInTheDocument()
		expect(screen.queryByText("No conversations yet")).not.toBeInTheDocument()
		expect(modal.getByRole("button", { name: "Cancel" })).toBeDisabled()
		expect(invalidateQueries).toHaveBeenCalledTimes(1)
		expect(invalidateQueries).toHaveBeenCalledWith({
			queryKey: sharedInboxesQueryKey(koboMart.code),
		})

		await act(async () => {
			finishListReload([supportInbox, billingInbox])
		})

		expect(await screen.findByText("No conversations yet")).toBeInTheDocument()
		expect(
			screen.getByText("Messages to billing@kobomart.com will show up here."),
		).toBeInTheDocument()
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
		expect(screen.getByRole("button", { name: "Billing" })).toHaveAttribute(
			"aria-current",
			"page",
		)
	})

	test("keeps Create inbox disabled for an invalid email", async () => {
		mockWorkspace()
		await openDirectory()
		const modal = await fillForm("Billing", "billing@")

		expect(
			await modal.findByText("Enter a valid email address"),
		).toBeInTheDocument()
		expect(modal.getByRole("button", { name: "Create inbox" })).toBeDisabled()
		expect(apiClient.post).not.toHaveBeenCalled()
	})

	test.each([
		[HttpStatusCode.Conflict, "A shared inbox with this email already exists"],
		[
			HttpStatusCode.BadRequest,
			"Check the name and email address, then try again",
		],
	])(
		"keeps the form open when creating fails with %i",
		async (status, message) => {
			mockWorkspace()
			mockPostUrls(apiClient).url(ApiPaths.SHARED_INBOXES).fail(status).apply()
			await openDirectory()
			const modal = await fillForm("Billing", "billing@kobomart.com")

			await user.click(modal.getByRole("button", { name: "Create inbox" }))

			expect(await modal.findByText(message)).toBeInTheDocument()
			const email = modal.getByLabelText("Email")
			expect(email).toHaveValue("billing@kobomart.com")
			const create = await modal.findByRole("button", {
				name: "Create inbox",
			})
			expect(create).toBeDisabled()

			await user.clear(email)
			await enter(email, "accounts@kobomart.com")
			await waitFor(() => expect(create).toBeEnabled())
		},
	)

	test("shows a toast and allows a retry when creating fails on the server", async () => {
		mockWorkspace()
		mockPostUrls(apiClient)
			.url(ApiPaths.SHARED_INBOXES)
			.fail(HttpStatusCode.InternalServerError)
			.apply()
		await openDirectory()
		const modal = await fillForm("Billing", "billing@kobomart.com")

		await user.click(modal.getByRole("button", { name: "Create inbox" }))

		expect(
			(
				await screen.findAllByText(
					"Could not create the inbox. Please try again",
				)
			)[0],
		).toBeInTheDocument()
		expect(modal.getByLabelText("Email")).toHaveValue("billing@kobomart.com")
		const create = await modal.findByRole("button", { name: "Create inbox" })
		await waitFor(() => expect(create).toBeEnabled())

		vi.mocked(apiClient.post).mockImplementation(async () => {
			mockWorkspace({ sharedInboxes: [billingInbox] })
			return { data: billingInbox }
		})
		await user.click(create)
		expect(await screen.findByText("No conversations yet")).toBeInTheDocument()
	})
})
