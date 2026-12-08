import { expect, test } from "@playwright/test";
import { VERBS } from "../../js/data/verbs.js";
import { getTypeLabel, getVerbTenses } from "../../js/data/tenses.js";
import { parseForm, toPlainText } from "../../js/forms.js";

const GREEN = "rgb(76, 175, 80)";
const RED = "rgb(244, 67, 54)";
const sortedVerbs = Object.keys(VERBS).sort((a, b) => a.localeCompare(b, "es"));

// Input in the practice table; row and col are 0-based (col 0 = first tense).
const practiceInput = (page, row, col) =>
    page
        .locator("#practice-tbody tr")
        .nth(row)
        .locator("td")
        .nth(col + 1)
        .locator("input");

test.beforeEach(async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
        // the site has no favicon; the browser's automatic request for it is not an app error
        if (msg.type() === "error" && !msg.location().url.endsWith("/favicon.ico")) errors.push(msg.text());
    });
    page.errors = errors;
    await page.goto("/index.html");
});

test.afterEach(async ({ page }) => {
    expect(page.errors, "errors in the browser console").toEqual([]);
});

test("shows all verbs alphabetically and starts with a random verb", async ({ page }) => {
    await expect(page.locator("#verb-list li")).toHaveText(sortedVerbs);

    const current = await page.locator("#verb-display").textContent();
    expect(sortedVerbs).toContain(current);
    await expect(page.locator(`#sidebar-verb-${current}`)).toHaveClass(/verb-active/);
    await expect(page.locator("#practice-tbody input")).toHaveCount(6 * getVerbTenses(VERBS[current]).length);
    await expect(page.locator("#answers-container")).toBeHidden();
});

for (const key of sortedVerbs) {
    test(`answers for "${key}" match the data`, async ({ page }) => {
        const verb = VERBS[key];
        const tenses = getVerbTenses(verb);

        await page.click(`#sidebar-verb-${key}`);
        await expect(page.locator("#verb-display")).toHaveText(key);
        await expect(page.locator("#practice-thead th")).toHaveText(["", ...tenses.map((t) => t.title)]);
        await expect(page.locator("#practice-tfoot th")).toHaveText(["", ...tenses.map((t) => t.marker)]);

        await page.click("#btn-show-answers");
        await expect(page.locator("#answers-container")).toBeVisible();
        await expect(page.locator("#btn-show-answers")).toBeHidden();
        await expect(page.locator("#answer-verb-type")).toHaveText(getTypeLabel(verb.type));

        const rows = page.locator("#answer-tbody tr");
        await expect(rows).toHaveCount(6);
        for (let row = 0; row < 6; row++) {
            const forms = tenses.map((tense) => verb.forms[tense.id][row]);
            await expect(rows.nth(row).locator("td:not(.pronoun)")).toHaveText(forms.map(toPlainText));
            const highlighted = forms.flatMap((form) =>
                parseForm(form)
                    .filter((s) => s.highlight)
                    .map((s) => s.text)
            );
            await expect(rows.nth(row).locator(".hl")).toHaveText(highlighted);
        }
    });
}

test("Check answer marks correct answers green and wrong ones red", async ({ page }) => {
    await page.click("#sidebar-verb-beber");

    await practiceInput(page, 0, 0).fill("bebo"); // correct
    await practiceInput(page, 0, 2).fill("bebi"); // correct, accent ignored
    await practiceInput(page, 1, 0).fill("bebo"); // wrong (tú)
    await practiceInput(page, 2, 4).fill(" BEBERÁ "); // correct, case and spaces ignored
    await page.click("#btn-check-answers");

    await expect(practiceInput(page, 0, 0)).toHaveCSS("color", GREEN);
    await expect(practiceInput(page, 0, 2)).toHaveCSS("color", GREEN);
    await expect(practiceInput(page, 1, 0)).toHaveCSS("color", RED);
    await expect(practiceInput(page, 2, 4)).toHaveCSS("color", GREEN);
    await expect(practiceInput(page, 3, 0)).not.toHaveAttribute("style", /color/); // untouched
});

test("arrow keys move between rows in the same column", async ({ page }) => {
    await page.click("#sidebar-verb-beber");

    await practiceInput(page, 0, 1).focus();
    await page.keyboard.press("ArrowDown");
    await expect(practiceInput(page, 1, 1)).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowUp"); // already in the first row: stays
    await expect(practiceInput(page, 0, 1)).toBeFocused();
});

test("selecting another verb crosses out the previous one and hides answers", async ({ page }) => {
    await page.click("#sidebar-verb-ir");
    await page.click("#btn-show-answers");
    await page.click("#sidebar-verb-ver");

    await expect(page.locator("#sidebar-verb-ir")).toHaveClass(/verb-crossed/);
    await expect(page.locator("#sidebar-verb-ver")).toHaveClass(/verb-active/);
    await expect(page.locator("#answers-container")).toBeHidden();
    await expect(page.locator("#btn-show-answers")).toBeVisible();
});

test("Random new verb picks a verb from the list", async ({ page }) => {
    await page.click("#btn-random");
    expect(sortedVerbs).toContain(await page.locator("#verb-display").textContent());
});
