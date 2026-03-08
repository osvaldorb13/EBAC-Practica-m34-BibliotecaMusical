import "@testing-library/jest-dom";

// Silenciar la advertencia de depreciación de act de React 18 que viene de Testing Library v14
const originalError = console.error;
console.error = (...args) => {
  if (
    typeof args[0] === "string" &&
    args[0].includes("ReactDOMTestUtils.act")
  ) {
    return;
  }
  originalError.call(console, ...args);
};
