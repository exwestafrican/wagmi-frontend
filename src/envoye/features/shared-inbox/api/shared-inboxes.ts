import { apiClient } from "@common/lib/api-client.ts"
import { ApiPaths } from "@envoye/constants.ts"
import type { SharedInbox } from "@envoye/features/shared-inbox/interface/shared-inbox.ts"
import type { CreateSharedInboxFormValues } from "@envoye/features/shared-inbox/schema/create-shared-inbox-schema.ts"
import {
	queryOptions,
	useMutation,
	useQuery,
	useQueryClient,
} from "@tanstack/react-query"

export const SHARED_INBOXES = "shared-inboxes"

export function sharedInboxesQueryKey(workspaceCode: string) {
	return [SHARED_INBOXES, workspaceCode]
}

export function sharedInboxesQueryOptions(workspaceCode: string) {
	return queryOptions({
		queryKey: sharedInboxesQueryKey(workspaceCode),
		queryFn: async () => {
			const res = await apiClient.get<SharedInbox[]>(ApiPaths.SHARED_INBOXES, {
				params: { workspaceCode },
			})
			return res.data
		},
	})
}

export function useSharedInboxes(workspaceCode: string) {
	return useQuery(sharedInboxesQueryOptions(workspaceCode))
}

export function useCreateSharedInbox(workspaceCode: string) {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: async ({ name, email }: CreateSharedInboxFormValues) => {
			const res = await apiClient.post<SharedInbox>(ApiPaths.SHARED_INBOXES, {
				workspaceCode,
				email,
				name,
			})
			return res.data
		},
		onSuccess: async () => {
			// Wait until the list includes the new inbox before the modal navigates.
			await queryClient.invalidateQueries({
				queryKey: sharedInboxesQueryKey(workspaceCode),
			})
		},
	})
}
