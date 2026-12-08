// Helpers for verb forms written with highlight markers, e.g. "d[ig]o".

const HIGHLIGHT_RE = /\[([^\]]+)\]/g;

// Splits a form into segments: [{ text: "d", highlight: false }, { text: "ig", highlight: true }, ...]
export function parseForm(form) {
    const segments = [];
    let lastIndex = 0;
    for (const match of form.matchAll(HIGHLIGHT_RE)) {
        if (match.index > lastIndex) {
            segments.push({ text: form.slice(lastIndex, match.index), highlight: false });
        }
        segments.push({ text: match[1], highlight: true });
        lastIndex = match.index + match[0].length;
    }
    if (lastIndex < form.length) {
        segments.push({ text: form.slice(lastIndex), highlight: false });
    }
    return segments;
}

// The form as the learner should type it, without highlight markers.
export function toPlainText(form) {
    return form.replace(/[[\]]/g, "");
}
