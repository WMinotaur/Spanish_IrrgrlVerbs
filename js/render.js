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
    tenses.forEach((tense) => {
        const th = el("th", { text: cellText(tense) });
        th.dataset.tense = tense.id;
        tr.append(th);
    });
    return tr;
}

// A verb form with its [highlighted] parts as <span class="hl">.
function formNodes(form) {
    return parseForm(form).map((segment) =>
        segment.highlight ? el("span", { className: "hl", text: segment.text }) : segment.text
    );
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

// Empty table the learner fills in. Every cell has data-tense, so phones can show one tense at a time.
// Each input cell also holds its answer (.inline-answer), shown under the input on phones only.
export function renderPracticeTable(verb, { thead, tbody, tfoot }) {
    const tenses = getVerbTenses(verb);

    thead.replaceChildren(headerRow(tenses, { cellText: (tense) => tense.title }));
    tfoot.replaceChildren(headerRow(tenses, { className: "time-markers", cellText: (tense) => tense.marker }));

    tbody.replaceChildren(
        ...PRONOUNS.map((pronoun, row) => {
            const tr = el("tr");
            tr.append(el("td", { className: "pronoun", text: pronoun }));
            tenses.forEach((tense) => {
                const input = el("input");
                input.type = "text";
                input.autocomplete = "off";
                // phones: no auto-capitalisation / autocorrect of Spanish words, "next" on the keyboard
                input.setAttribute("autocapitalize", "off");
                input.setAttribute("autocorrect", "off");
                input.spellcheck = false;
                input.enterKeyHint = "next";
                input.setAttribute("aria-label", `${pronoun}, ${tense.title}`);
                const answer = el("div", { className: "inline-answer" });
                answer.append(...formNodes(verb.forms[tense.id][row]));
                const td = el("td");
                td.dataset.tense = tense.id;
                td.append(input, answer);
                tr.append(td);
            });
            return tr;
        })
    );
}

// Phones: tab bar with one button per tense. onSelect(tenseId) is called on click.
export function renderTenseTabs(container, verb, onSelect) {
    container.replaceChildren(
        ...getVerbTenses(verb).map((tense) => {
            const tab = el("button", { className: "tense-tab", text: tense.short });
            tab.type = "button";
            tab.setAttribute("role", "tab");
            tab.dataset.tense = tense.id;
            tab.addEventListener("click", () => onSelect(tense.id));
            return tab;
        })
    );
}

// Phones: shows only the given tense's column and marks its tab as selected.
export function showTense(verb, tenseId, { table, tabs, marker, counter }) {
    const tenses = getVerbTenses(verb);
    const index = tenses.findIndex((tense) => tense.id === tenseId);

    table.querySelectorAll("[data-tense]").forEach((cell) => {
        cell.classList.toggle("tab-hidden", cell.dataset.tense !== tenseId);
    });
    tabs.querySelectorAll(".tense-tab").forEach((tab) => {
        const selected = tab.dataset.tense === tenseId;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
        if (selected) tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    marker.textContent = tenses[index].marker;
    counter.textContent = `${index + 1} / ${tenses.length}`;
}

// Phones: a tab gets a green dot when all six forms of that tense are correct.
export function markCompletedTabs(table, tabs) {
    tabs.querySelectorAll(".tense-tab").forEach((tab) => {
        const inputs = table.querySelectorAll(`td[data-tense="${tab.dataset.tense}"] input`);
        tab.classList.toggle("done", [...inputs].every((input) => input.classList.contains("is-correct")));
    });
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
                td.append(...formNodes(verb.forms[tense.id][row]));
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
