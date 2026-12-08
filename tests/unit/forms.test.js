import { describe, expect, it } from "vitest";
import { parseForm, toPlainText } from "../../js/forms.js";

describe("parseForm", () => {
    it("returns one plain segment when there is no highlight", () => {
        expect(parseForm("bebo")).toEqual([{ text: "bebo", highlight: false }]);
    });

    it("splits highlighted parts", () => {
        expect(parseForm("d[ig]o")).toEqual([
            { text: "d", highlight: false },
            { text: "ig", highlight: true },
            { text: "o", highlight: false }
        ]);
    });

    it("handles highlights at the start, at the end and several in a row", () => {
        expect(parseForm("[ir]é")).toEqual([
            { text: "ir", highlight: true },
            { text: "é", highlight: false }
        ]);
        expect(parseForm("do[y]")).toEqual([
            { text: "do", highlight: false },
            { text: "y", highlight: true }
        ]);
        expect(parseForm("[a][b]")).toEqual([
            { text: "a", highlight: true },
            { text: "b", highlight: true }
        ]);
    });
});

describe("toPlainText", () => {
    it("removes highlight markers", () => {
        expect(toPlainText("estoy d[i]ciendo")).toBe("estoy diciendo");
        expect(toPlainText("bebo")).toBe("bebo");
    });
});
