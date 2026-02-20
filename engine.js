import { calculatorState } from "./state.js";

import { tokenize } from "./tokenizer.js";

import { parse } from "./parser.js";

import { evaluate } from "./evaluator.js";

export { calculatorState };

export function compute(expression) {
    calculatorState.error = null;
    calculatorState.result = null;

    try {
        calculatorState.expression = expression;

        // 1) Tokenize
        calculatorState.tokens = tokenize(expression);

        // 2) Parse
        const tree = parse(calculatorState.tokens);
        
        // 3) Evaluate
        const result = evaluate(tree);

        calculatorState.result = result;

        // 4) Save history
        calculatorState.history.push({expression,result});
        
        return calculatorState;
        
    } catch (err){
        calculatorState.error = err.message || "Unknown error";
    }
    return calculatorState;
}