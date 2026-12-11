function factorial(n) {
    if (!Number.isInteger(n)) {
        throw new TypeError("n має бути цілим числом");
    }

    if (n < 0) {
        throw new RangeError("n не може бути від’ємним");
    }

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log("factorial(5):", factorial(5));
console.log("factorial(0):", factorial(0));
console.log("factorial(1):", factorial(1));

for (const n of [-5, 2.5, "5", null]) {
    try {
        console.log(factorial(n));
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }
}
