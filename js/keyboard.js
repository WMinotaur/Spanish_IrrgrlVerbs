// Keyboard navigation in the practice table, within the same column (tense):
//   Arrow Up / Arrow Down - previous / next row
//   Enter                 - next row ("next" key on phone keyboards); in the last row it closes the keyboard

export function enableArrowNavigation(tbody) {
    tbody.addEventListener("keydown", (event) => {
        const input = event.target;
        if (input.tagName.toLowerCase() !== "input") return;

        let direction;
        if (event.key === "ArrowUp") direction = -1;
        else if (event.key === "ArrowDown" || event.key === "Enter") direction = 1;
        else return;

        const td = input.closest("td");
        const tr = td.closest("tr");
        const cellIndex = Array.from(tr.children).indexOf(td);
        const targetRow = direction < 0 ? tr.previousElementSibling : tr.nextElementSibling;

        const targetInput = targetRow?.children[cellIndex]?.querySelector("input");
        if (targetInput) {
            targetInput.focus();
            event.preventDefault();
        } else if (event.key === "Enter") {
            input.blur();
            event.preventDefault();
        }
    });
}
