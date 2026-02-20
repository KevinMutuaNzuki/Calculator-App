export function tokenize(expression) {
    const tokens = [];
    let currentNumber = "";

    for (let char of expression) {
        // Ignore spaces
        if (char === " ") continue;

        // Build numbers (digits or decimal point)
        if (isDigit(char) || char === ".") {
            currentNumber += char;
            continue;
        }
        // If we hit an operator or parenthesis
        if (currentNumber !== "") {
            tokens.push(currentNumber);
            currentNumber = "";
        }
        tokens.push(char);
    }
    // Push last number if exists
    if (currentNumber !== "") {
        tokens.push(currentNumber);
    }
    return tokens;
}

function isDigit(char) {
    return char >="0" && char <= "9";
}