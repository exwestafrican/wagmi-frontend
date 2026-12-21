import { NIGERIA_UTC_OFFSET_HOURS } from "@fahari/features/booking/nigeria-time.ts"
import { format } from "date-fns"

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

export function formatDateTime(
	day: number,
	month: number,
	year: number,
	hour: number,
	minute: number,
) {
	// The guest picks a time in Nigeria, whatever timezone their device is in.
	return new Date(
		Date.UTC(year, month - 1, day, hour - NIGERIA_UTC_OFFSET_HOURS, minute),
	).toISOString()
}

export function formatRideDateTime(date: Date, time: string) {
	const [hour, minute] = time.split(":").map(Number)
	return formatDateTime(
		date.getDate(),
		date.getMonth() + 1,
		date.getFullYear(),
		hour,
		minute,
	)
}
