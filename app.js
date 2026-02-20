import { compute, calculatorState } from "./engine.js";

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

// Always start clean
resetCalculator();

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.value;

    if (val === "C") {
      resetCalculator();
      return;
    }

    if (val === "=") {
      if (!display.textContent || display.textContent === "0") return;

      const state = compute(display.textContent);

      if (state.error) {
        display.textContent = "ERROR";
      } else {
        display.textContent = state.result;
      }

      // After computing, we keep only the result in display
      calculatorState.expression = "";
      return;
    }

    // Append numbers/operators safely
    if (display.textContent === "0" || calculatorState.expression === "") {
      display.textContent = val;
    } else {
      display.textContent += val;
    }

    // Keep expression synced
    calculatorState.expression = display.textContent;
  });
});

function resetCalculator() {
  display.textContent = "0";
  calculatorState.expression = "";
  calculatorState.result = null;
  calculatorState.tokens = [];
  calculatorState.error = null;
}
