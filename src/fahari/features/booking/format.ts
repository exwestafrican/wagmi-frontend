import { format } from "date-fns"

export const RIDE_TIME_ZONE = "Africa/Lagos"
const RIDE_UTC_OFFSET = "+01:00"

export function formatNightlyPrice(amount: number, currency: string) {
	return new Intl.NumberFormat("en-NG", {
		style: "currency",
		currency,
		currencyDisplay: "narrowSymbol",
		maximumFractionDigits: 0,
	}).format(amount)
}

export function formatStayDate(date: Date) {
	return format(date, "d MMM yyyy")
}

export function lagosCalendarDay(now = new Date()) {
	const lagosDate = new Intl.DateTimeFormat("en-CA", {
		timeZone: RIDE_TIME_ZONE,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).format(now)
	const [year, month, day] = lagosDate.split("-").map(Number)
	return new Date(year, month - 1, day)
}

export function formatRideDateTime(date: Date, time: string) {
	const [hour, minute] = time.split(":").map(Number)
	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, "0")
	const day = String(date.getDate()).padStart(2, "0")
	const hours = String(hour).padStart(2, "0")
	const minutes = String(minute).padStart(2, "0")
	return new Date(
		`${year}-${month}-${day}T${hours}:${minutes}:00${RIDE_UTC_OFFSET}`,
	).toISOString()
}
