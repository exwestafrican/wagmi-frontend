import { IrokoDetails } from "@barn/features/residences/details/iroko.tsx"
import type { ComponentType } from "react"

export enum ResidenceStatus {
	AVAILABLE = "AVAILABLE",
}

export type Residence = {
	name: string
	description: string
	type: string
	location: string
	status: ResidenceStatus
	yearlyRent: number
	numberOfPerson: number
	recommendedIncomeLevel: number
	coverImageUrl: string
	otherImages: string[]
	floorPlanImageUrl: string
	details: ComponentType<{ residence: Residence }>
	facilityAndAmenities: {
		name: string
		tooltip?: string
	}[]
	monthlyUtilities: {
		name: string
		amount: number
		tooltip?: string
		description?: string
	}[]
	landmarks: {
		name: string
		duration: number
		approximate: boolean
	}[]
}

// Demo residence from Tumisé. Homepage listing fields come from this object.
export const irokoResidence: Residence = {
	name: "iroko",
	description: "Shared apartment - 3 private rooms - ogba lagos",
	type: "3-bedroom shared apartment",
	location: "ogba, lagos",
	status: ResidenceStatus.AVAILABLE,
	yearlyRent: 4_860_000,
	numberOfPerson: 3,
	recommendedIncomeLevel: 600_000,
	coverImageUrl: "/barn/oaks/common_room.png",
	otherImages: [
		"/barn/oaks/foyer.png",
		"/barn/oaks/common_room_and_dinning.png",
		"/barn/oaks/dinning.png",
		"/barn/oaks/dinning_wide.png",
		"/barn/oaks/kitchen_from_entrance.png",
		"/barn/oaks/kitchen_wide.png",
		"/barn/oaks/bedroom_1.png",
		"/barn/oaks/bedroom_2.png",
		"/barn/oaks/bedroom_3.png",
		"/barn/oaks/bathroom.png",
	],
	floorPlanImageUrl: "/barn/oaks/movement_path.png",
	details: IrokoDetails,
	facilityAndAmenities: [
		{ name: "washing machine" },
		{
			name: "generator",
			tooltip:
				"We provide a generator for the home, but you'd need to fuel it.",
		},
		{ name: "microwave" },
		{ name: "fitted kitchen" },
		{
			name: "fridge",
			tooltip: "A fridge is provided for residents to share.",
		},
	],
	monthlyUtilities: [
		{
			name: "facility management",
			amount: 75_000,
			tooltip: "Compound cleaning and bin disposal.",
		},
		{
			name: "utility management",
			amount: 75_000,
			tooltip:
				"We use this to maintain facilities provided like generator, pumping machine, fridge etc.",
		},
		{
			name: "water",
			amount: 69_434.67,
			description: "",
			tooltip:
				"We'll provide you 75L of fuel every quarter for you to use to fuel the generator towards pumping water.",
		},
		{
			name: "internet",
			amount: 70_701,
			tooltip: "100 Mbps internet provided.",
		},
	],
	landmarks: [
		{ name: "allen avenue", duration: 20, approximate: true },
		{ name: "isalu hospital", duration: 7, approximate: false },
		{ name: "i-fitness gym, Acme", duration: 14, approximate: false },
		{ name: "ikeja city mall", duration: 20, approximate: true },
	],
}

export const residences = [irokoResidence]

// Slideshow order: cover first, then the other photographs.
export function residenceImages(residence: Residence): string[] {
	return [residence.coverImageUrl, ...residence.otherImages].filter(
		(src) => src.length > 0,
	)
}

export const BARN_CONTACT_EMAIL = "thebarnoaks@gmail.com"
