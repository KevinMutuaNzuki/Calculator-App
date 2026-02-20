export const calculatorState = {
  expression: "",   // what the user typed: "12+3*4"
  tokens: [],       // broken pieces of expression
  result: null,     // final number
  history: [],      // past calculations
  error: null       // error message if something breaks
};