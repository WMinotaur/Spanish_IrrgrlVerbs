// Entry point: connects data, state and rendering to the page.
import { VERBS } from "./data/verbs.js";
import { getTypeLabel } from "./data/tenses.js";
import { getCurrentVerb, setCurrentVerb } from "./state.js";
import { checkAnswer } from "./quiz.js";
import { enableArrowNavigation } from "./keyboard.js";
import { renderVerbList, markVerbInList, renderPracticeTable, renderAnswerTable, markAnswers } from "./render.js";

const $ = (id) => document.getElementById(id);

const dom = {
    verbList: $("verb-list"),
    verbDisplay: $("verb-display"),
    answerVerbName: $("answer-verb-name"),
    answerVerbType: $("answer-verb-type"),
    answersContainer: $("answers-container"),
    btnRandom: $("btn-random"),
    btnCheck: $("btn-check-answers"),
    btnToggleAnswers: $("btn-toggle-answers"),
    practice: { thead: $("practice-thead"), tbody: $("practice-tbody"), tfoot: $("practice-tfoot") },
    answer: { thead: $("answer-thead"), tbody: $("answer-tbody") }
};

const verbKeys = Object.keys(VERBS).sort((a, b) => a.localeCompare(b, "es"));

function selectVerb(verbKey) {
    const previous = setCurrentVerb(verbKey);
    markVerbInList(previous, verbKey);

    dom.verbDisplay.textContent = verbKey;
    dom.answerVerbName.textContent = verbKey;
    dom.answerVerbType.textContent = getTypeLabel(VERBS[verbKey].type);

    renderPracticeTable(VERBS[verbKey], dom.practice);
    setAnswersVisible(false);
}

function randomizeVerb() {
    const randomIndex = Math.floor(Math.random() * verbKeys.length);
    selectVerb(verbKeys[randomIndex]);
}

// Shows or hides the answers table; the button label follows the state.
function setAnswersVisible(visible) {
    if (visible) renderAnswerTable(VERBS[getCurrentVerb()], dom.answer);
    dom.answersContainer.style.display = visible ? "block" : "none";
    dom.btnToggleAnswers.textContent = visible ? "Hide answer" : "Show answer";
    dom.btnToggleAnswers.setAttribute("aria-expanded", String(visible));
}

function toggleAnswers() {
    setAnswersVisible(dom.answersContainer.style.display !== "block");
}

function checkAnswers() {
    markAnswers(dom.practice.tbody, VERBS[getCurrentVerb()], checkAnswer);
}

dom.btnRandom.addEventListener("click", randomizeVerb);
dom.btnCheck.addEventListener("click", checkAnswers);
dom.btnToggleAnswers.addEventListener("click", toggleAnswers);
enableArrowNavigation(dom.practice.tbody);

renderVerbList(dom.verbList, verbKeys, selectVerb);
randomizeVerb();
