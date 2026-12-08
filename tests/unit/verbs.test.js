// Validates js/data/verbs.js, so a typo in the data fails the tests
// instead of silently breaking a table on the page.
import { describe, expect, it } from "vitest";
import { VERBS } from "../../js/data/verbs.js";
import { PRONOUNS, TENSES, VERB_TYPES } from "../../js/data/tenses.js";

const tenseIds = TENSES.map((tense) => tense.id);
// text with optional, non-empty, non-nested [highlights]
const VALID_FORM = /^[^[\]<>]*(\[[^[\]<>]+\][^[\]<>]*)*$/;

describe("verb data", () => {
    it("has verbs", () => {
        expect(Object.keys(VERBS).length).toBeGreaterThan(0);
    });

    it("keeps verbs in alphabetical order in the file", () => {
        const keys = Object.keys(VERBS);
        expect(keys).toEqual([...keys].sort((a, b) => a.localeCompare(b, "es")));
    });

    describe.each(Object.entries(VERBS))("%s", (key, verb) => {
        it("has a lowercase infinitive as its key", () => {
            expect(key).toMatch(/^[a-zñ]+$/);
        });

        it("has a known type (or null for no label)", () => {
            if (verb.type !== null) expect(Object.keys(VERB_TYPES)).toContain(verb.type);
        });

        it("defines only known tenses, at least one", () => {
            const ids = Object.keys(verb.forms);
            expect(ids.length).toBeGreaterThan(0);
            ids.forEach((id) => expect(tenseIds).toContain(id));
        });

        it("has one well-formed form per pronoun in every tense", () => {
            for (const [tense, forms] of Object.entries(verb.forms)) {
                expect(forms, tense).toHaveLength(PRONOUNS.length);
                forms.forEach((form, i) => {
                    expect(typeof form, `${tense}[${i}]`).toBe("string");
                    expect(form.trim(), `${tense}[${i}] is empty`).not.toBe("");
                    expect(form, `${tense}[${i}] has invalid [highlight] markers`).toMatch(VALID_FORM);
                });
            }
        });
    });
});
