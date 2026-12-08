// DOM rendering. Builds elements with createElement/textContent (no HTML strings).
import { PRONOUNS, getVerbTenses } from "./data/tenses.js";
import { parseForm } from "./forms.js";

function el(tag, { className, text } = {}) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function headerRow(tenses, { className, cellText }) {
    const tr = el("tr", { className });
    tr.append(el("th"));
    tenses.forEach((tense) => tr.append(el("th", { text: cellText(tense) })));
    return tr;
}

// Sidebar list of verbs. onSelect(verbKey) is called when an item is clicked.
export function renderVerbList(listEl, verbKeys, onSelect) {
    listEl.replaceChildren(
        ...verbKeys.map((verbKey) => {
            const li = el("li", { text: verbKey });
            li.id = "sidebar-verb-" + verbKey;
            li.addEventListener("click", () => onSelect(verbKey));
            return li;
        })
    );
}

// Crosses out the previously practised verb and marks the current one.
export function markVerbInList(previousKey, currentKey) {
    if (previousKey) {
        const oldLi = document.getElementById("sidebar-verb-" + previousKey);
        if (oldLi) {
            oldLi.classList.add("verb-crossed");
            oldLi.classList.remove("verb-active");
        }
    }
    const newLi = document.getElementById("sidebar-verb-" + currentKey);
    if (newLi) newLi.classList.add("verb-active");
}

// Empty table the learner fills in.
export function renderPracticeTable(verb, { thead, tbody, tfoot }) {
    const tenses = getVerbTenses(verb);

    thead.replaceChildren(headerRow(tenses, { cellText: (tense) => tense.title }));
    tfoot.replaceChildren(headerRow(tenses, { className: "time-markers", cellText: (tense) => tense.marker }));

    tbody.replaceChildren(
        ...PRONOUNS.map((pronoun) => {
            const tr = el("tr");
            tr.append(el("td", { className: "pronoun", text: pronoun }));
            tenses.forEach(() => {
                const input = el("input");
                input.type = "text";
                input.autocomplete = "off";
                const td = el("td");
                td.append(input);
                tr.append(td);
            });
            return tr;
        })
    );
}

// Table with the correct forms; irregular parts are highlighted.
export function renderAnswerTable(verb, { thead, tbody }) {
    const tenses = getVerbTenses(verb);

    thead.replaceChildren(headerRow(tenses, { cellText: (tense) => tense.title }));

    tbody.replaceChildren(
        ...PRONOUNS.map((pronoun, row) => {
            const tr = el("tr");
            tr.append(el("td", { className: "pronoun", text: pronoun }));
            tenses.forEach((tense) => {
                const td = el("td");
                td.append(
                    ...parseForm(verb.forms[tense.id][row]).map((segment) =>
                        segment.highlight ? el("span", { className: "hl", text: segment.text }) : segment.text
                    )
                );
                tr.append(td);
            });
            return tr;
        })
    );
}

// Marks each filled-in input as correct or wrong (colours are in CSS).
// Empty inputs keep their current mark.
export function markAnswers(tbody, verb, checkAnswer) {
    const tenses = getVerbTenses(verb);
    tbody.querySelectorAll("tr").forEach((tr, row) => {
        tr.querySelectorAll("input").forEach((input, col) => {
            const result = checkAnswer(input.value, verb.forms[tenses[col].id][row]);
            if (result === "empty") return;
            input.classList.toggle("is-correct", result === "correct");
            input.classList.toggle("is-wrong", result === "wrong");
        });
    });
}
