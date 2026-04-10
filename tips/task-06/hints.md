# Task 6: Fill Dialog with Data

<details>
<summary>Hint 1: Create a typed data interface for the dialog</summary>

Create a `preview-dialog.data.ts` file in the preview-dialog folder.
Define an interface with the three pieces of data the dialog needs to
display: the popup text, the popup type, and whether it is blocking.

</details>

<details>
<summary>Hint 2: Type the dialog's inputData</summary>

In the Preview Dialog component, change `inputData: unknown` to use
your new `PreviewDialogData` type. This gives you type-safe access to
the data inside the dialog template.

</details>

<details>
<summary>Hint 3: Pass data when opening the dialog</summary>

In the Program Node component's `openPreviewDialog`, construct a
`PreviewDialogData` object from the current Application Node text and
Program Node parameters. Pass it as the second argument to
`openCustomDialog<PreviewDialogData>()`. You can also provide
`GenericDialogOptions` for custom button labels, and handle the
`CloseReason` when the dialog returns.

</details>

<details>
<summary>Hint 4: Display the data in the dialog HTML</summary>

Use `inputData.text`, `inputData.popupType`, and `inputData.blocking`
in the dialog template. Consider using `<ur-icon>` with the popup type
as the icon name, a `<ur-heading>`, the text in a `<p>` tag, and a
`<ur-checkbox>` to show the blocking state.

</details>

<details>
<summary>Hint 5: Create a dynamic Program Node label</summary>

In the behavior worker, update `createProgramNodeLabel` to return a
string that reflects the node's current state — for example showing the
popup type and whether execution will halt or continue based on the
blocking property.

</details>
