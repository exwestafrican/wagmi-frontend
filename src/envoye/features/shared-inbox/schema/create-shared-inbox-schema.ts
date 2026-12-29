import { z } from "zod"

export const SHARED_INBOX_NAME_MAX_LENGTH = 100
export const SHARED_INBOX_EMAIL_MAX_LENGTH = 255

export const createSharedInboxSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, { message: "Name is required" })
		.max(SHARED_INBOX_NAME_MAX_LENGTH, {
			message: `Name must be ${SHARED_INBOX_NAME_MAX_LENGTH} characters or fewer`,
		}),
	email: z
		.string()
		.trim()
		.toLowerCase()
		.pipe(z.email({ message: "Enter a valid email address" })),
})

export type CreateSharedInboxFormValues = z.infer<
	typeof createSharedInboxSchema
>
