# Task 5: Add Preview Dialog

<details>
<summary>Hint 1: Add validation to the Program Node behavior worker</summary>

Currently the program can be executed even when no text has been set in
the Application Node. The `validate` function should use `ProgramBehaviorAPI`
to fetch the Application Node and check whether `applicationNode.text` is
truthy. Return `{ isValid: true }` or `{ isValid: false }` accordingly.

</details>

<details>
<summary>Hint 2: Access the Application Node from within the behavior worker</summary>

Since the behavior worker runs in a Web Worker context, you cannot use
Angular services. Instead, instantiate `new ProgramBehaviorAPI(self)` and
call `api.applicationService.getApplicationNode(...)` with the fully
qualified node ID. The `validate` function must be `async` to `await` this.

</details>

<details>
<summary>Hint 3: Create the Preview Dialog component</summary>

Create a `preview-dialog/` folder under `my-daemon-program/` with three
files: `.component.ts`, `.component.html`, and `.component.scss`. The
component must implement `WebComponentDialogComponent` from
`@universal-robots/contribution-api/angular`, which requires `@Input()
inputData`, `@Output() outputDataChange`, and `@Output() canSave`.

Optionally, use the Angular CLI to scaffold the component:
`ng generate component components/my-daemon-program/preview-dialog --no-standalone`

</details>

<details>
<summary>Hint 4: Add a button that opens the dialog</summary>

In the Program Node template, add a `<ur-button>` that calls
`openPreviewDialog()` on click. In the component, implement
`openPreviewDialog()` using
`this.presenterAPI.dialogService.openCustomDialog()` with the dialog's
registered element name.

</details>

<details>
<summary>Hint 5: Register the dialog in AppModule</summary>

The Preview Dialog component must be registered in two places inside
`app.module.ts`:
1. Add it to the `declarations` array in `@NgModule`
2. In `ngDoBootstrap()`, use `createCustomElement()` and
   `customElements.define()` to register it as a web component

</details>
