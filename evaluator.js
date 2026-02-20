export function evaluate(node) {
    if (typeof node === "string") {
        return Number(node);
    }
    if (Array.isArray(node) && node.length === 1) {
        return evaluate(node[0]);
    }
    const [left, operator, right] = node;

    const leftValue = evaluate(left);
    const rightValue = evaluate(right);

    switch (operator) {
        case "+":
            return leftValue + rightValue;
        case "-":
            return leftValue - rightValue;
        case "*":
            return leftValue * rightValue;
        case "/":
            if (rightValue === 0) {
                throw new Error("Division By Zero");
            }
            return  leftValue / rightValue;                         
    }
}