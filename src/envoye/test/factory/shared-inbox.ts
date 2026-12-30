import { Factory } from "fishery"
import type { SharedInbox } from "@envoye/features/shared-inbox/interface/shared-inbox.ts"
import { mockFakeCode } from "@common/test/helpers/mocks.ts"

export const sharedInboxFactory = Factory.define<SharedInbox>(
	({ sequence }) => ({
		id: sequence,
		workspaceCode: mockFakeCode(),
		email: `support${sequence}@kobomart.com`,
		name: "Support",
		createdById: sequence,
		createdAt: "2026-06-01T09:00:00.000Z",
	}),
)
