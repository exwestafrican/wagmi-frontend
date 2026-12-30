import type { Permission } from "@envoye/constants.ts"
import { usePermission } from "@envoye/features/permission/api/permissions.ts"

export function usePermissions(workspaceCode: string) {
	const {
		data: permissions = [],
		isPending,
		isError,
	} = usePermission(workspaceCode)

	function hasPermission(permission: Permission) {
		return permissions.includes(permission)
	}

	function doesNotHavePermission(permission: Permission) {
		return !hasPermission(permission)
	}

	return {
		hasPermission,
		doesNotHavePermission,
		isPending,
		isError,
	}
}
