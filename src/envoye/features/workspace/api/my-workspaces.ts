import { apiClient } from "@common/lib/api-client.ts"
import { ApiPaths } from "@envoye/constants.ts"
import type { MyWorkspace } from "@envoye/features/workspace/interface/workspace.interface.ts"
import { queryOptions, useQuery } from "@tanstack/react-query"

export const MY_WORKSPACES_QUERY_KEY = "my-workspaces"

export function myWorkspacesQueryOptions(enabled = true) {
	return queryOptions({
		queryKey: [MY_WORKSPACES_QUERY_KEY],
		queryFn: async () => {
			const res = await apiClient.get<MyWorkspace[]>(ApiPaths.MY_WORKSPACES)
			return res.data
		},
		enabled,
		refetchOnWindowFocus: false,
	})
}

// Only fetches once `enabled` is true, so the list loads when the switcher opens.
export function useMyWorkspaces(enabled: boolean) {
	return useQuery(myWorkspacesQueryOptions(enabled))
}
