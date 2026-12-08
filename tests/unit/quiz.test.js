import { describe, expect, it } from "vitest";
import { checkAnswer, normalizeAnswer } from "../../js/quiz.js";

describe("normalizeAnswer", () => {
    it("lowercases, trims and removes accents", () => {
        expect(normalizeAnswer("  Bebí ")).toBe("bebi");
        expect(normalizeAnswer("ESTÁIS BEBIENDO")).toBe("estais bebiendo");
    });

    it("keeps ñ as n (accent-insensitive)", () => {
        expect(normalizeAnswer("año")).toBe("ano");
    });

    it("returns an empty string for empty input", () => {
        expect(normalizeAnswer("")).toBe("");
        expect(normalizeAnswer(undefined)).toBe("");
    });
});

describe("checkAnswer", () => {
    it("accepts the exact form", () => {
        expect(checkAnswer("digo", "d[ig]o")).toBe("correct");
    });

    it("ignores highlight markers, case, spaces and accents", () => {
        expect(checkAnswer(" HE DICHO ", "he d[ich]o")).toBe("correct");
        expect(checkAnswer("bebi", "bebí")).toBe("correct");
    });

    it("rejects a different form", () => {
        expect(checkAnswer("decio", "d[ig]o")).toBe("wrong");
    });

    it("reports empty input separately", () => {
        expect(checkAnswer("", "d[ig]o")).toBe("empty");
        expect(checkAnswer("   ", "d[ig]o")).toBe("empty");
    });
});
