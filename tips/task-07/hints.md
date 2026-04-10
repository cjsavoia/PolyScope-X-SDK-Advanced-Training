# Task 7: Translate URCap

<details>
<summary>Hint 1: Restructure the English i18n JSON</summary>

Open `src/assets/i18n/en.json`. The existing structure has basic entries
for node titles. You need to add translation keys for all the UI strings
you hardcoded in previous tasks: the "Blocking?" label, "Choose type of
Popup" text, the "More" button label, and the tree node label parts
(including interpolation parameters for dynamic values like popup type).

</details>

<details>
<summary>Hint 2: Create the Japanese translation file</summary>

Create `src/assets/i18n/ja.json` with the same key structure as `en.json`,
but with Japanese translations for all the strings. Keep technical terms
like "My Daemon" in English (or katakana) and translate UI-facing text.

</details>

<details>
<summary>Hint 3: Use the translate pipe in the Program Node template</summary>

Replace hardcoded strings in the Program Node HTML with the `translate`
pipe. For example, change `'Blocking?'` to
`'program.tree.nodes.blocking?' | translate`. Do the same for the popup
type label and the button text.

</details>

<details>
<summary>Hint 4: Use TranslatedProgramLabelPart for the tree label</summary>

Replace the plain string label from Task 6 with an array of
`TranslatedProgramLabelPart` objects. Each part has a `type` (`'primary'`
or `'secondary'`), a `translationKey` that references your i18n JSON,
and optionally `interpolateParams` for dynamic values like the popup type.

</details>
