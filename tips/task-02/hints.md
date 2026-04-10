# Task 2: Set the Text in Container

<details>
<summary>Hint 1: Add an input field to the Application Node HTML</summary>

Use the `<ur-dialog-input>` component in your Application Node template.
Bind the `[value]` to `applicationNode.text` and listen to the
`(valueChanged)` event to capture user input. Use the `@if` control flow
block instead of `*ngIf`.

</details>

<details>
<summary>Hint 2: Add the text property to the Application Node interface</summary>

In `my-daemon-application.node.ts`, add an optional `text` property of
type `string`. Making it optional (`text?: string`) means it will be
`undefined` when the node is first created, before the user types anything.

</details>

<details>
<summary>Hint 3: Handle text changes in the component</summary>

Create an `onTextChanged($event)` method in the Application Node component.
It should update `this.applicationNode.text` with the new value (treating
empty/whitespace-only strings as `undefined`), then call the XMLRPC client's
`set_text` method to push the text to the backend, and finally call
`saveNode()` to persist the change.

</details>

<details>
<summary>Hint 4: Sync persisted text on reload</summary>

When PolyScope reloads, the Application Node already has the saved `text`
but the Python backend has restarted fresh. In `ngOnChanges`, after creating
the XMLRPC client, check if `this.applicationNode?.text` is set. If it is,
call `set_text` first to sync the backend, then call `get_text`. Otherwise
just call `get_text`.

</details>
