// Grammar constants shared by all verbs.

// Row order of every conjugation table. Each verb's form lists follow this order.
export const PRONOUNS = ["yo", "tú", "él / ella", "nts.", "vts.", "ellos/as"];

// Columns, in display order. A verb shows only the tenses it defines.
// Titles use the names common in Spanish textbooks from Spain (the RAE name in brackets where it differs).
// short: tab label on phones.
export const TENSES = [
    { id: "present", title: "Presente", short: "Presente", marker: "CADA DÍA" }, // hago
    { id: "progressive", title: "Presente continuo", short: "P. continuo", marker: "AHORA" }, // estoy haciendo (estar + gerundio)
    { id: "past", title: "Pretérito indefinido", short: "Indefinido", marker: "AYER" }, // hice (pretérito perfecto simple)
    { id: "perfect", title: "Pretérito perfecto", short: "P. perfecto", marker: "YA" }, // he hecho (pretérito perfecto compuesto)
    { id: "future", title: "Futuro simple", short: "Futuro", marker: "MAÑANA" } // haré
];

// Labels shown next to the verb name in the answers header.
export const VERB_TYPES = {
    irregular: "(irregular verb)",
    "stem-changing": "(stem-changing verb)",
    "stem-changing-irregular": "(stem-changing irregular verb)"
};

export function getTypeLabel(type) {
    return type ? VERB_TYPES[type] : "";
}

// Tenses defined for the given verb, in display order.
export function getVerbTenses(verb) {
    return TENSES.filter((tense) => tense.id in verb.forms);
}
