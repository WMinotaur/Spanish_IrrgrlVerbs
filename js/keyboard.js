// Arrow Up / Arrow Down move focus between inputs in the same column.

export function enableArrowNavigation(tbody) {
    tbody.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;

        const input = event.target;
        if (input.tagName.toLowerCase() !== "input") return;

        const td = input.closest("td");
        const tr = td.closest("tr");
        const cellIndex = Array.from(tr.children).indexOf(td);
        const targetRow = event.key === "ArrowUp" ? tr.previousElementSibling : tr.nextElementSibling;

        const targetInput = targetRow?.children[cellIndex]?.querySelector("input");
        if (targetInput) {
            targetInput.focus();
            event.preventDefault();
        }
    });
}
