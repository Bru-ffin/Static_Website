function isprime(dividend) {
    let result = true
    for (let divisor = 2; divisor <= Math.floor((dividend - 1) / 2); divisor++) {
        if (dividend % divisor == 0) {
            let result = false
            return result
        }
    }
    return result


}
