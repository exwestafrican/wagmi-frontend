// Rides happen in Nigeria, so every date and time on the booking page means
// Nigerian time (UTC+1 all year, no daylight saving), whatever timezone the
// guest's device is set to.
export const NIGERIA_UTC_OFFSET_HOURS = 1

const HOUR_MS = 3_600_000

// The calendar day it is in Nigeria right now, as a local-midnight Date the
// date pickers can work with.
export function todayInNigeria(now = new Date()) {
	const nigeria = new Date(now.getTime() + NIGERIA_UTC_OFFSET_HOURS * HOUR_MS)
	return new Date(
		nigeria.getUTCFullYear(),
		nigeria.getUTCMonth(),
		nigeria.getUTCDate(),
	)
}
