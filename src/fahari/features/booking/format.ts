import { TZDate } from "@date-fns/tz"
import { format } from "date-fns"

export const RIDE_TIME_ZONE = "Africa/Lagos"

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
	return new Date(
		new TZDate(
			date.getFullYear(),
			date.getMonth(),
			date.getDate(),
			hour,
			minute,
			RIDE_TIME_ZONE,
		).getTime(),
	).toISOString()
}

export function formatPickedRideDateTime(date: Date, time: string) {
	const [hour = "00", minute = "00"] = time.split(":")
	return `${format(date, "yyyy-MM-dd")}T${hour.padStart(2, "0")}:${minute.padStart(2, "0")}:00`
}
