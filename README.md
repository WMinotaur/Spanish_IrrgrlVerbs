# Spanish Verb Conjugation Practice

A simple, interactive web app to practice Spanish verb conjugations in various tenses.

## Access via link

https://wminotaur.github.io/Spanish_IrrgrlVerbs/

## Screenshots

<table>
  <tr>
    <td align="center"><b>Practice Mode</b></td>
    <td align="center"><b>Answer Mode</b></td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://github.com/WMinotaur/Spanish_IrrgrlVerbs/blob/d1389249d2067d584f6011151d1f973345e8967a/screenshots/GeneralLook.png">
        <img alt="Practice Mode" src="screenshots/GeneralLook.png" width="100%" />
      </a>
    </td>
    <td width="50%">
      <a href="https://github.com/WMinotaur/Spanish_IrrgrlVerbs/blob/d1389249d2067d584f6011151d1f973345e8967a/screenshots/GeneralLookAnswear.png">
        <img alt="Answer Mode" src="screenshots/GeneralLookAnswer.png" width="100%" />
      </a>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2"><b>Answer Button</b></td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <a href="https://github.com/WMinotaur/Spanish_IrrgrlVerbs/blob/171966aa11deb163155fadb79a04b4ab7401cdd3/screenshots/AnswerButton.png">
        <img alt="Answer Button" src="screenshots/AnswerButton.png" width="50%" />
      </a>
    </td>
  </tr>
</table>

## Development

The app is plain HTML, CSS and JavaScript modules — no build step.

### Run locally

JavaScript modules do not load from `file://`, so opening `index.html` by double-clicking shows an empty page.
Serve the folder over HTTP instead:

- VS Code: right-click `index.html` → **Show Preview** (Live Preview extension), or
- `npm run serve` and open http://127.0.0.1:4173

### Project structure

```
index.html            page markup
css/styles.css        styles
js/main.js            entry point: wires buttons and list to the logic
js/render.js          builds the tables and the verb list
js/quiz.js            answer checking
js/forms.js           [highlight] markers in verb forms
js/keyboard.js        arrow-key navigation in the table
js/state.js           current verb
js/data/tenses.js     pronouns, tenses, verb type labels
js/data/verbs.js      verb conjugations
tests/unit/           Vitest tests (logic + data validation)
tests/e2e/            Playwright tests (whole page in a browser)
```

### Adding a verb

Add an entry to `js/data/verbs.js` (keep the alphabetical order). Each tense has six forms in the order
yo, tú, él/ella, nts., vts., ellos/as. Put the irregular part in square brackets to highlight it:

```js
"decir": {
    type: "irregular",
    forms: {
        present: ["d[ig]o", "d[i]ces", "d[i]ce", "decimos", "decís", "d[i]cen"],
        past: ["d[ij]e", "d[ij]iste", "d[ijo]", "d[ij]imos", "d[ij]isteis", "d[ij]eron"]
    }
}
```

Available tenses: `present`, `progressive`, `past`, `perfect`, `future` — tenses you leave out are not shown.
`type` is one of the keys of `VERB_TYPES` in `js/data/tenses.js`, or `null`.

### Tests and checks

```bash
npm install
npx playwright install chromium   # once, or use a system browser: CHROMIUM_PATH=/usr/bin/chromium
npm run lint          # ESLint
npm run format        # Prettier (format:check only checks)
npm test              # unit tests
npm run test:e2e      # browser tests
npm run check         # everything above
```

The same checks run on GitHub for pull requests and before every deployment to GitHub Pages.
