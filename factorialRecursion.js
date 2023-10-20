function factorial(num) {
    if (num > 1) {
        fact = num * factorial(num - 1)
        return fact;
    }
    else {
        return num;
    }
}
console.log(factorial(32));