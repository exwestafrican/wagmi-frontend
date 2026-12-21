import { apiClient } from "@common/lib/api-client.ts"
import { FahariApiPaths } from "@fahari/constants.ts"
import type { TripTypeCode } from "@fahari/features/booking/chauffeur-client.ts"
import {
	RIDE_TIME_ZONE,
	formatPickedRideDateTime,
} from "@fahari/features/booking/format.ts"
import type { Booking } from "@fahari/features/booking/schema/booking.schema.ts"
import { useMutation } from "@tanstack/react-query"
import { parsePhoneNumberFromString } from "libphonenumber-js"

export type CreateRideRequest = {
	experienceCode: string
	numberOfPassengers: number
	pickupLocation: string
	nearestLandmark?: string
	pickupDateTime: string
	departureDateTime?: string
	firstName: string
	lastName: string
	email: string
	phoneNumber: {
		countryCallingCode: string
		nationalNumber: string
	}
	timezone: string
}

function toPhoneNumber(phone: string) {
	const parsed = parsePhoneNumberFromString(phone, "NG")
	if (!parsed?.isValid()) {
		throw new Error("A valid phone number is required")
	}
	return {
		countryCallingCode: `+${parsed.countryCallingCode}`,
		nationalNumber: parsed.nationalNumber,
	}
}

export function toCreateRideRequest(
	booking: Booking,
	code: string,
	numberOfPassengers: number,
	tripType: TripTypeCode,
): CreateRideRequest {
	const nearestLandmark = booking.nearestLandmark?.trim()
	const request: CreateRideRequest = {
		experienceCode: code,
		numberOfPassengers,
		pickupLocation: booking.pickupAddress.trim(),
		pickupDateTime: formatPickedRideDateTime(
			booking.pickupDate,
			booking.pickupTime,
		),
		firstName: booking.firstName.trim(),
		lastName: booking.lastName.trim(),
		email: booking.email.trim(),
		phoneNumber: toPhoneNumber(booking.phone),
		timezone: RIDE_TIME_ZONE,
	}
	if (nearestLandmark) request.nearestLandmark = nearestLandmark
	if (tripType === "round_trip") {
		request.departureDateTime = formatPickedRideDateTime(
			booking.departureDate,
			booking.departureTime,
		)
	}
	return request
}

export function useCreateRideRequest() {
	return useMutation({
		mutationFn: (data: CreateRideRequest) => {
			return apiClient.post(FahariApiPaths.RIDE_REQUESTS, data)
		},
	})
}
