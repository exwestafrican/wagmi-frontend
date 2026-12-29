import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@common/components/ui/form"
import { Button } from "@common/components/ui/button"
import { EnvoyeInput } from "@envoye/components/envoye-input.tsx"
import {
	type LoginData,
	loginSchema,
} from "@envoye/features/auth/schema/loginSchema.ts"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useLogin } from "@envoye/features/auth/api/login.ts"
import { toast } from "sonner"
import { SplitLayout } from "@common/components/split-layout.tsx"
import { Link, useNavigate } from "@tanstack/react-router"
import { Pages } from "@common/utils/pages.ts"
import { CHECK_MAIL_REASON } from "@common/constants.ts"

const LoginPage = () => {
	const navigate = useNavigate()
	const { mutate: loginUser, isPending } = useLogin()
	const form = useForm<LoginData>({
		resolver: zodResolver(loginSchema),
		mode: "onChange",
		defaultValues: { email: "" },
	})

	const onSubmit = (data: LoginData) => {
		loginUser(data, {
			onSuccess: () => {
				form.reset()
				navigate({
					to: Pages.CHECK_EMAIL,
					search: (previous: { redirect?: string }) => ({
						redirect: previous.redirect,
						email: data.email,
						type: CHECK_MAIL_REASON.LOGIN_SUCCESS,
					}),
				})
			},
			onError: async () => {
				form.reset()
				toast.error("Unable to login", {
					description: "Invalid account",
				})
			},
		})
	}

	return (
		<SplitLayout className="justify-center md:justify-start">
			<div className="flex flex-1 flex-col md:justify-center justify-start  px-6 py-10 sm:px-10 md:px-12 lg:px-14  md:w-3/5">
				<div className="mb-8 w-full max-w-md">
					<h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
						Welcome back
					</h1>
					<p className="mt-2 text-sm text-neutral-500 sm:text-base">
						Ready to kick some but?!
					</p>
				</div>
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="w-full md:max-w-125 lg:max-w-175 flex flex-col gap-4 "
					>
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<EnvoyeInput placeholder="jd@xxx.com" {...field} />
									</FormControl>
									<FormDescription className="text-xs">
										Please enter your registered email address
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Button
							disabled={!form.formState.isValid || isPending}
							className="cursor-pointer"
							type="submit"
						>
							{isPending ? "Frolicking..." : "Login"}
						</Button>

						<p className="text-center text-sm text-neutral-600">
							No account yet?{" "}
							<Link
								to={Pages.SIGNUP}
								className="font-medium text-[#3B82F6] hover:underline"
							>
								Sign up
							</Link>
						</p>
					</form>
				</Form>
			</div>
		</SplitLayout>
	)
}

export default LoginPage
