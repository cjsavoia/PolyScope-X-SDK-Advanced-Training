# Task 9: Create Your Own Smart Skill

<details>
<summary>Hint 1: Understand the existing scaffold</summary>

The initial project scaffold already includes a Smart Skill with a
registered behavior worker, component, and entry in `app.module.ts`.
Your job is to make it functional — the boilerplate is there, but
`startExecution` currently returns an empty `ScriptBuilder`.

</details>

<details>
<summary>Hint 2: Add URScript to startExecution</summary>

The `startExecution` function in the Smart Skill behavior worker is what
runs when the user activates the skill. Use `ScriptBuilder` to generate
a `popup()` call. The `ScriptBuilder` has a convenience method
`builder.popup(message, title, level, blocking)` that generates the
correct URScript. Import `PopupLevel` from the contribution API.

</details>

<details>
<summary>Hint 3: Clean up the behavior worker</summary>

The scaffold includes a large commented-out `createProgramNode` block
for Teach mode support. You can remove this if your Smart Skill does
not need Teach mode recording. Keep the `factory`, `startExecution`,
and `stopExecution` functions.

</details>

<details>
<summary>Hint 4: Update the Smart Skill template</summary>

The scaffold HTML uses `*ngIf` — update it to the `@if` control flow
syntax and add a simple message or any UI elements you want the skill's
presenter to show.

</details>
