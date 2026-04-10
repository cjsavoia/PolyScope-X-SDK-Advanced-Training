# Task 3: Connect Application and Program Nodes

<details>
<summary>Hint 1: Make ngOnChanges async</summary>

You need to `await` the call to fetch the Application Node, so change the
Program Node component's `ngOnChanges` signature from a synchronous method
to `async ngOnChanges(...): Promise<void>`.

</details>

<details>
<summary>Hint 2: Fetch the Application Node from within the Program Node</summary>

Use `this.presenterAPI.applicationService.getApplicationNode()` and pass the
fully qualified Application Node ID in the format
`${VENDOR_ID}-${URCAP_ID}-my-daemon-application`. Cast the result to your
`MyDaemonApplicationNode` type. Store it in a component property.

</details>

<details>
<summary>Hint 3: Map Application Node data to the Program Node</summary>

After fetching the Application Node, check that both `this.applicationNode`
and `this.contributedNode` exist. Then copy the text — but handle the case
where `applicationNode.text` is `undefined` by falling back to a placeholder
like `'not set'`. Use `console.log` to verify the connection works.

</details>

<details>
<summary>Hint 4: Make the parameters property required</summary>

In `my-daemon-program.node.ts`, change `parameters?:` to `parameters:` (remove
the question mark). This prevents TypeScript errors later when you access
`this.contributedNode.parameters.text` directly.

</details>
