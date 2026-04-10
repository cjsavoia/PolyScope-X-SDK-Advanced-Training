# Task 4: Add More Functionality

<details>
<summary>Hint 1: Add a preamble to the Application Node behavior worker</summary>

The Application Node's `generatePreambleScriptCode` currently returns an
empty `ScriptBuilder`. You need to make it connect to the backend via
XMLRPC at script execution time. Use `rpc_factory` with the
`servicegateway` URL pattern and call `set_text` with the node's text.

</details>

<details>
<summary>Hint 2: Add popup type radio buttons in the Program Node HTML</summary>

Use `<ur-radio-group>` with `<ur-radio-button>` children. Define an array
of options (`['Info', 'Warning', 'Error']`) in the component class and
iterate over them using `@for (option of options; track option)` rather
than hardcoding each button. Bind the selected value to
`this.contributedNode.parameters.popupType`.

</details>

<details>
<summary>Hint 3: Add a blocking checkbox in the Program Node HTML</summary>

Use `<ur-checkbox>` and bind `[checked]` to
`this.contributedNode.parameters.blocking`. Listen to the change event
to update the property and call `saveNode()`.

</details>

<details>
<summary>Hint 4: Add popupType and blocking to the Program Node interface</summary>

In `my-daemon-program.node.ts`, add `popupType: string` and
`blocking: boolean` as required properties inside `parameters`. Set
default values in the behavior worker's `createProgramNode` factory.

</details>

<details>
<summary>Hint 5: Generate the popup URScript in the Program Node behavior worker</summary>

The URScript `popup(s, title, warning, error, blocking)` function shows a
dialog on the teach pendant. In `generateScriptCodeBefore`, call
`my_daemon.get_text()` to fetch the message, then build a `popup()` call
with conditional `True`/`False` flags based on `node.parameters.popupType`
and `node.parameters.blocking`.

</details>
