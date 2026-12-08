// Application state: which verb is being practised.

let currentVerb = null;

export function getCurrentVerb() {
    return currentVerb;
}

// Sets the current verb and returns the previous one (or null).
export function setCurrentVerb(verbKey) {
    const previous = currentVerb;
    currentVerb = verbKey;
    return previous;
}
