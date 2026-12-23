export type ResidenceRichTextMark = {
	type: "text" | "p"
	value: string[]
	bold: number[]
	underline: number[]
	italic: number[]
	strike: number[]
}

export type ResidenceHeadingNode = {
	node: "h"
	content: ResidenceRichTextMark[]
}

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
	mainSection: {
		name: string
		content: ResidenceHeadingNode[]
	}
	subSections: {
		name: string
		content: ResidenceRichTextMark[]
	}[]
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
	mainSection: {
		name: "overview",
		content: [
			{
				node: "h",
				content: [
					{
						type: "p",
						value: "designed to breath - and work together".split(" "),
						bold: [],
						underline: [],
						italic: [],
						strike: [],
					},
					{
						type: "p",
						value:
							"The Oaks is an apartment for rent from The Barn in Ogba. The plan is built around two ideas: keep the home cool with air, and keep people connected in the shared core.".split(
								" ",
							),
						bold: [],
						underline: [],
						italic: [],
						strike: [],
					},
				],
			},
		],
	},
	subSections: [
		{
			name: "airflow",
			content: [
				{
					type: "p",
					value:
						"An open spine runs from the entrance balcony through living, dining, and kitchen, with bedrooms on the perimeter for light and cross-breeze. Mesh screens and patterned openings keep rooms divided without shutting the air down — so cooling leans on ventilation first, air-conditioning second.".split(
							" ",
						),
					bold: [],
					underline: [],
					italic: [],
					strike: [],
				},
			],
		},
		{
			name: "collaborative workspace",
			content: [
				{
					type: "p",
					value:
						"A conventional dining set is replaced with a bar counter and detachable dining units — freer movement, deeper kitchen storage, and a shared table that works for meals or laptop days. Private rooms stay private; the centre of the home stays communal.".split(
							" ",
						),
					bold: [],
					underline: [],
					italic: [],
					strike: [],
				},
			],
		},
	],
	facilityAndAmenities: [
		{ name: "washing machine" },
		{
			name: "generator",
			tooltip: "we provide a generator for the home, but you'd need to fuel it",
		},
		{ name: "microwave" },
		{ name: "fitted kitchen" },
		{
			name: "fridge",
			tooltip: "a fridge is provided for residence to share",
		},
	],
	monthlyUtilities: [
		{
			name: "facility management",
			amount: 75_000,
			tooltip: "Compound cleaning and Bin disposal,",
		},
		{
			name: "utility management",
			amount: 75_000,
			tooltip:
				"we use this to maintain facilities provided like generator, pumping machine, fridge etc.",
		},
		{
			name: "water",
			amount: 69_434.67,
			description: "",
			tooltip:
				"We'll provide you 75L fuel every quarter for you to use to fuel the generator towards pumping water.",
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
