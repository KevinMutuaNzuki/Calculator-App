export function parse(tokens) {
    let i = 0;

    function parseExpression() {
        const output = [];

        while (i < tokens.length) {
            const token = tokens[i];
            if (token === "(") {
                i++;
                output.push(parseExpression());
                continue;
            }
            if (token === ")") {
                i++;
                break;
            }
            if (token === "*" || token === "/") {
                const left = output.pop();
                i++;
                const right = parseTerm();
                output.push([left, token, right]);
                continue;
            }
            if (token === "+" || token === "-") {
                const left = output.pop();
                i++;
                const right = parseTerm();
                output.push([left, token, right]);
                continue;                
            }
            output.push(token);
            i++;
        }
        return output;
    }
    function parseTerm() {
        const token = tokens[i];

        if (token === "(") {
            i++;                // skip "("
            const expr = parseExpression();
            return expr;        // parseExpression already consumes ")"
        }
        i++;                    // consume number
        return token;
    }

    return parseExpression();
}
