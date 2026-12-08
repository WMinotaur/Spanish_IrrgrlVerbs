// Answer checking. Pure functions, no DOM access.
import { toPlainText } from "./forms.js";

// Lowercase, trimmed, accents removed: "Bebí " -> "bebi".
export function normalizeAnswer(text) {
    if (!text) return "";
    return text
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// Returns "correct", "wrong" or "empty" for one table cell.
export function checkAnswer(userInput, expectedForm) {
    const answer = normalizeAnswer(userInput);
    if (answer === "") return "empty";
    return answer === normalizeAnswer(toPlainText(expectedForm)) ? "correct" : "wrong";
}
