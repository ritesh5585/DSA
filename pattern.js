function printPattern(n) {

    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            process.stdout.write("* ");
        }
        console.log();
    }
}

// printPattern(5)

function printRightTriangleNumbers(n) {
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            process.stdout.write(j + " ")
        }
        console.log()
    }
}

// printRightTriangleNumbers(5)

function printRightTriangleAlphabets(n) {
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            const char = String.fromCharCode(64 + j);
            process.stdout.write(char + " ");
        }
        console.log()
    }
}

// printRightTriangleAlphabets(5)

function printPattern(n) {
    for (let i = n; i >= 1; i--) {
        for (let j = i; j >= 1; j--) {
            process.stdout.write("* ")
        }
        console.log()
    }
}

// printPattern(5)

function printMirroredRightTriangle(n) {
    for (let i = 1; i <= n; i++) {
        for (let j = i; j <= n - 1; j++) {
            process.stdout.write("  ")
        }
        for (let k = 1; k <= i; k++) {
            process.stdout.write("* ")
        }
        console.log()
    }
}

// printMirroredRightTriangle(5)

function printVShapePattern(n) {
    const cols = 2 * n - 1;

    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= cols; j++) {
            if (j === i || j === cols - i + 1) {
                process.stdout.write("*");
            } else {
                process.stdout.write(" ");
            }
        }
        console.log();
    }

}

// printVShapePattern(5)

function printXPattern(n) {
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= n; j++) {
            if (j === i || j === n - i + 1) {
                process.stdout.write("*");
            } else {
                process.stdout.write(" ");
            }
        }
        console.log();
    }
}

printXPattern(5)