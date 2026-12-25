function factorial(n: number): number {

    let factorialResult: number = 1

    if (n < 0) {
        throw new Error('Factorial cannot be calculated for negative numbers')
    } else if (!Number.isInteger(n)) {
        throw new Error('Factorial requires an integer')
    } else if (n > 0 && Number.isInteger(n)) {
        for (let i = 2; i <= n; i++) {
            factorialResult = factorialResult * i
        }

    } return factorialResult

}

try {
    console.log(factorial(5))
    console.log(factorial(-1))
    console.log(factorial(2.5))
} catch (error) {
    console.log('Error', (error as Error).message)
}