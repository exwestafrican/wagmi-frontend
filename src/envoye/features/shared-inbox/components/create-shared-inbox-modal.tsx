import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "@tanstack/react-router"
import { HttpStatusCode, isAxiosError } from "axios"
import { useForm, useFormState } from "react-hook-form"
import { Toaster, sileo } from "sileo"
import "sileo/styles.css"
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
import { Input } from "@common/components/ui/input"
import useSpinnerVerbs from "@common/hooks/spinner-verb.ts"
import { logger } from "@common/lib/logger.ts"
import { useCreateSharedInbox } from "@envoye/features/shared-inbox/api/shared-inboxes.ts"
import {
	type CreateSharedInboxFormValues,
	SHARED_INBOX_EMAIL_MAX_LENGTH,
	SHARED_INBOX_NAME_MAX_LENGTH,
	createSharedInboxSchema,
} from "@envoye/features/shared-inbox/schema/create-shared-inbox-schema.ts"

const defaultValues: CreateSharedInboxFormValues = { name: "", email: "" }

const inputClassName =
	"h-10 rounded-lg shadow-none focus-visible:border-shared-inbox-accent focus-visible:ring-1 focus-visible:ring-shared-inbox-accent"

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
		if (nextOpen) {
			onOpenChange(true)
		} else if (!isPending) {
			close()
		}
	}

	function onSubmit(values: CreateSharedInboxFormValues) {
		if (isPending) return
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
				if (status === HttpStatusCode.Conflict) {
					form.setError("email", {
						message: "A shared inbox with this email already exists",
					})
				} else if (status === HttpStatusCode.BadRequest) {
					form.setError("root", {
						message: "Check the name and email address, then try again",
					})
				} else {
					logger.error(error)
					sileo.error({
						title: "Couldn't create this inbox",
						description: "Something went wrong. Please try again.",
					})
				}
			},
		})
	}

	return (
		<>
			{/* The dialog is portaled after this at z-50, so lift the toast above it. */}
			<div className="relative z-60">
				<Toaster position="top-center" theme="light" />
			</div>
			<Dialog open={open} onOpenChange={handleOpenChange}>
				<DialogContent
					onInteractOutside={(event) => {
						// Dismissing the toast should keep the form and its values.
						if (
							event.target instanceof Element &&
							event.target.closest("[data-sileo-viewport]")
						) {
							event.preventDefault()
						}
					}}
					className="gap-4 rounded-2xl sm:max-w-[440px] [&>[data-slot=dialog-close]]:top-7 [&>[data-slot=dialog-close]]:right-6"
				>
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
											<Input
												className={inputClassName}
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
											<Input
												type="email"
												className={inputClassName}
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
									className="h-11 cursor-pointer rounded-lg bg-shared-inbox-accent text-white hover:bg-shared-inbox-accent/90 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:opacity-100"
									disabled={isPending || !isValid}
								>
									{isPending ? `${spinnerVerb}...` : "Create inbox"}
								</Button>
							</div>
						</form>
					</Form>
				</DialogContent>
			</Dialog>
		</>
	)
}
