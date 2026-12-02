export const FAHARI_WORKSPACE_CODE = ""

export const FahariPages = {
	BOOKING: "/booking",
	BOOKING_SUCCESS: "/booking/success",
} as const

export const FahariApiPaths = {
	CHAUFFEUR_CLIENT: "booking/chauffeur-client",
	RIDE_FARE: "booking/calculate/ride-fare",
	RIDE_REQUESTS: "booking/ride-requests",
} as const

export const FahariAdminPages = {
	LOGIN: "/admin",
	CHECK_EMAIL: "/admin/check-email",
	ACCOUNTS: "/admin/accounts",
	BOOKINGS: "/admin/bookings",
} as const

export const FahariAdminApiPaths = {
	LOGIN: "fahari/auth/admin/login",
	VERIFY_OTP: "fahari/auth/verify-otp",
	ME: "fahari/auth/me",
	USERS: "fahari/admin/users",
	RESERVED_ACCOUNT: "fahari/admin/users/reserved-account",
	PROVISION_RESERVED_ACCOUNT: "fahari/admin/users/provision-reserved-account",
	CLIENT_PICKUP: "client-pickup",
} as const
