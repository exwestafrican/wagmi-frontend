export function sum(numbers: number[]) {
	return numbers.reduce((partialSum, amount) => partialSum + amount, 0)
}
