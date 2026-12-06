function naturalNumbers(n) {
    for (let i = 1; i <= n; i++) {
        process.stdout.write(i + " ");
    }
}

naturalNumbers(15);

function printNumbers(n) {
    for (let i = n; i >= 1; i--) {
        process.stdout.write(i + " ");
    }
}

printNumbers(15)

function sumUpToN(n) {
    let sum = 0
    for (let i = 1; i <= n; i++) {
        sum += i
    }
    console.log(sum)
    return sum
}

sumUpToN(5);

function factorial(n) {
    let fac = 1
    for (let i = 1; i <= n; i++) {
        fac *= i
    }
    console.log(fac)
    return fac

}

factorial(5)

function printFactors(n) {
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            process.stdout.write(i + " ");
        }
    }
}

printFactors(12)

function sumEvenOddInRange(start, end) {

    if (start > end) {
        let temp = start
        start = end
        end = temp
    }

    let evenSum = 0
    let oddSum = 0

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            evenSum += i;
        } else {
            oddSum += i;
        }
    }
    console.log(evenSum, oddSum)
    return [evenSum, oddSum]


}

sumEvenOddInRange(1, 5)

function isPrime(n) {
    if (n < 2) return "Not Prime"
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return "Not Prime"
        }
    }
    return "Prime"
}

console.log(isPrime(100));
console.log(isPrime(7));

function calculatePower(a, b) {
    let fac = 1

    for (let i = 1; i <= b; i++) {
        fac = fac * a
    }
    return fac
}

console.log(calculatePower(4, 4))


function factorial(num) {
    let fact = 1
    for (let i = 1; i <= num; i++) {
        fact *= i
    }
    return fact
}

function isStrongNumber(n) {
    let temp = n
    let sum = 0

    while (temp > 0) {
        sum += factorial(temp % 10)

        temp = Math.floor(temp / 10)
    }
    return sum === n ? "Yes" : "No"
}
console.log(isStrongNumber(145))

function sumOfDigits(n) {
    let sum = 0
    while (n > 0) {
        let digits = n % 10
        sum += digits

        n = Math.floor(n / 10)
    }
    return sum
}

console.log(sumOfDigits(145))

function isAutomorphic(n) {
    let sqr = n * n
    let temp = n, digits = 0

    while (temp > 0) {
        digits++
        temp = Math.floor(temp / 10)
    }

    let lastDigits = sqr % Math.pow(10, digits)

    return lastDigits == n ? "Yes" : "No"
}

console.log(isAutomorphic(25))

function reverseNumber(n) {
    let rev = 0

    while (n > 0) {
        let digit = n % 10
        rev = rev * 10 + digit
        n = Math.floor(n / 10)
    }
    return rev
}

console.log(reverseNumber(1234))

// helper.js



function checkHarshad(n) {
    let temp = n
    let num = 0

    while (n > 0) {
        let digit = n % 10
        num += digit

        n = Math.floor(n / 10)
    }
    if (n % num == 0) {
        return "Harshad Number"
    } else {
        return "Not Harshad Number"
    }


}

console.log(checkHarshad(18)) // For example, 18 is a Harshad number because 1+ 8 = 9, and 18 % 9
// == 0.

