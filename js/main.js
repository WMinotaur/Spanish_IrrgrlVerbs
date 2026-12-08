// Entry point: connects data, state and rendering to the page.
import { VERBS } from "./data/verbs.js";
import { getTypeLabel, getVerbTenses } from "./data/tenses.js";
import { getCurrentVerb, setCurrentVerb } from "./state.js";
import { checkAnswer } from "./quiz.js";
import { enableArrowNavigation } from "./keyboard.js";
import {
    renderVerbList,
    markVerbInList,
    renderPracticeTable,
    renderAnswerTable,
    markAnswers,
    renderTenseTabs,
    showTense,
    markCompletedTabs
} from "./render.js";

const $ = (id) => document.getElementById(id);

const dom = {
    verbList: $("verb-list"),
    sidebar: $("verb-sidebar"),
    verbDisplay: $("verb-display"),
    answerVerbName: $("answer-verb-name"),
    answerVerbType: $("answer-verb-type"),
    answersContainer: $("answers-container"),
    btnRandom: $("btn-random"),
    btnCheck: $("btn-check-answers"),
    btnToggleAnswers: $("btn-toggle-answers"),
    btnVerbList: $("btn-verb-list"),
    practiceTable: $("practice-table"),
    practice: { thead: $("practice-thead"), tbody: $("practice-tbody"), tfoot: $("practice-tfoot") },
    answer: { thead: $("answer-thead"), tbody: $("answer-tbody") },
    tabs: { table: $("practice-table"), tabs: $("tense-tabs"), marker: $("tense-marker"), counter: $("tense-counter") }
};

const verbKeys = Object.keys(VERBS).sort((a, b) => a.localeCompare(b, "es"));

function selectVerb(verbKey) {
    const previous = setCurrentVerb(verbKey);
    markVerbInList(previous, verbKey);
    setVerbListOpen(false);

    const verb = VERBS[verbKey];
    dom.verbDisplay.textContent = verbKey;
    dom.answerVerbName.textContent = verbKey;
    dom.answerVerbType.textContent = getTypeLabel(verb.type);

    renderPracticeTable(verb, dom.practice);
    renderTenseTabs(dom.tabs.tabs, verb, selectTense);
    selectTense(getVerbTenses(verb)[0].id);
    setAnswersVisible(false);
}

// Phones: which tense column is shown (on wider screens all columns are visible).
function selectTense(tenseId) {
    showTense(VERBS[getCurrentVerb()], tenseId, dom.tabs);
}

function randomizeVerb() {
    const randomIndex = Math.floor(Math.random() * verbKeys.length);
    selectVerb(verbKeys[randomIndex]);
}

// Shows or hides the answers (a table below on wide screens, under each input on phones).
function setAnswersVisible(visible) {
    if (visible) renderAnswerTable(VERBS[getCurrentVerb()], dom.answer);
    dom.answersContainer.style.display = visible ? "block" : "none";
    dom.practiceTable.classList.toggle("show-answers", visible);
    dom.btnToggleAnswers.querySelector(".label-long").textContent = visible ? "Hide answer" : "Show answer";
    dom.btnToggleAnswers.querySelector(".label-short").textContent = visible ? "Hide" : "Answer";
    dom.btnToggleAnswers.setAttribute("aria-expanded", String(visible));
}

function toggleAnswers() {
    setAnswersVisible(dom.answersContainer.style.display !== "block");
}

function checkAnswers() {
    markAnswers(dom.practice.tbody, VERBS[getCurrentVerb()], checkAnswer);
    markCompletedTabs(dom.practiceTable, dom.tabs.tabs);
}

// Phones: the verb list opens as a dropdown under the "Verbs" button.
function setVerbListOpen(open) {
    dom.sidebar.classList.toggle("open", open);
    dom.btnVerbList.setAttribute("aria-expanded", String(open));
}

dom.btnRandom.addEventListener("click", randomizeVerb);
dom.btnCheck.addEventListener("click", checkAnswers);
dom.btnToggleAnswers.addEventListener("click", toggleAnswers);
dom.btnVerbList.addEventListener("click", (event) => {
    event.stopPropagation();
    setVerbListOpen(!dom.sidebar.classList.contains("open"));
});
document.addEventListener("click", (event) => {
    if (!dom.sidebar.contains(event.target)) setVerbListOpen(false);
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setVerbListOpen(false);
});
enableArrowNavigation(dom.practice.tbody);

renderVerbList(dom.verbList, verbKeys, selectVerb);
randomizeVerb();
