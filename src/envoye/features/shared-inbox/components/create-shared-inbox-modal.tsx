import { Button } from "@common/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@common/components/ui/dialog"
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@common/components/ui/form"
import useSpinnerVerbs from "@common/hooks/spinner-verb.ts"
import { logger } from "@common/lib/logger.ts"
import { EnvoyeInput } from "@envoye/components/envoye-input.tsx"
import { useCreateSharedInbox } from "@envoye/features/shared-inbox/api/shared-inboxes.ts"
import {
	type CreateSharedInboxFormValues,
	SHARED_INBOX_EMAIL_MAX_LENGTH,
	SHARED_INBOX_NAME_MAX_LENGTH,
	createSharedInboxSchema,
} from "@envoye/features/shared-inbox/schema/create-shared-inbox-schema.ts"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "@tanstack/react-router"
import { HttpStatusCode, isAxiosError } from "axios"
import { useForm, useFormState } from "react-hook-form"
import { toast } from "sonner"

const defaultValues: CreateSharedInboxFormValues = { name: "", email: "" }

export function CreateSharedInboxModal({
	workspaceCode,
	open,
	onOpenChange,
}: {
	workspaceCode: string
	open: boolean
	onOpenChange: (open: boolean) => void
}) {
	const navigate = useNavigate()
	const spinnerVerb = useSpinnerVerbs()
	const { mutate, isPending } = useCreateSharedInbox(workspaceCode)
	const form = useForm<CreateSharedInboxFormValues>({
		resolver: zodResolver(createSharedInboxSchema),
		defaultValues,
		mode: "onChange",
	})
	const { isValid, errors } = useFormState({ control: form.control })
	const submitError = errors.root?.message

	function close() {
		form.reset(defaultValues)
		onOpenChange(false)
	}

	function handleOpenChange(nextOpen: boolean) {
		// Keep the form open until the create and the inbox list reload finish.
		if (isPending) return

		if (nextOpen) {
			onOpenChange(true)
		} else {
			close()
		}
	}

	function onSubmit(values: CreateSharedInboxFormValues) {
		mutate(values, {
			onSuccess: (created) => {
				close()
				void navigate({
					to: "/workspace/shared-inbox",
					search: { code: created.workspaceCode, sharedInboxId: created.id },
				})
			},
			onError: (error) => {
				const status = isAxiosError(error) ? error.response?.status : undefined
				switch (status) {
					case HttpStatusCode.Conflict:
						form.setError("email", {
							message: "A shared inbox with this email already exists",
						})
						break
					case HttpStatusCode.BadRequest:
						form.setError("root", {
							message: "Check the name and email address, then try again",
						})
						break
					default:
						logger.error(error)
						toast.error("Could not create the inbox. Please try again")
				}
			},
		})
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogContent className="gap-4 rounded-2xl sm:max-w-[440px] [&>[data-slot=dialog-close]]:top-7 [&>[data-slot=dialog-close]]:right-6">
				<DialogHeader className="gap-4 text-left">
					<DialogTitle className="pr-6 text-xl leading-6">
						New shared inbox
					</DialogTitle>
					<DialogDescription className="text-[13px]">
						Name the inbox and set the email address customers will write to.
					</DialogDescription>
				</DialogHeader>

				<Form {...form}>
					<form
						noValidate
						onSubmit={form.handleSubmit(onSubmit)}
						className="space-y-4"
					>
						<FormField
							control={form.control}
							name="name"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-[13px]">Name</FormLabel>
									<FormControl>
										<EnvoyeInput
											placeholder="e.g. Billing"
											autoComplete="off"
											maxLength={SHARED_INBOX_NAME_MAX_LENGTH}
											readOnly={isPending}
											{...field}
										/>
									</FormControl>
									<FormMessage className="text-xs" />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-[13px]">Email</FormLabel>
									<FormControl>
										<EnvoyeInput
											type="email"
											placeholder="billing@company.com"
											autoComplete="off"
											maxLength={SHARED_INBOX_EMAIL_MAX_LENGTH}
											readOnly={isPending}
											{...field}
										/>
									</FormControl>
									<FormMessage className="text-xs" />
								</FormItem>
							)}
						/>
						{submitError && (
							<p role="alert" className="text-xs text-destructive">
								{submitError}
							</p>
						)}
						<div className="grid grid-cols-2 gap-2.5">
							<Button
								type="button"
								variant="outline"
								className="h-11 cursor-pointer rounded-lg shadow-none"
								onClick={close}
								disabled={isPending}
							>
								Cancel
							</Button>
							<Button
								type="submit"
								className="h-11 min-w-0 cursor-pointer overflow-hidden rounded-lg bg-envoye-accent text-white hover:bg-envoye-accent/90 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:opacity-100"
								disabled={isPending || !isValid}
							>
								<span className="min-w-0 truncate">
									{isPending ? `${spinnerVerb}...` : "Create inbox"}
								</span>
							</Button>
						</div>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	)
}
