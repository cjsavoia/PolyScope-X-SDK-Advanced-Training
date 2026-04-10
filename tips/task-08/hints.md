# Task 8: Access the Robot Type

<details>
<summary>Hint 1: Find the right API service</summary>

The `ApplicationPresenterAPI` exposes several services. Look at the
`safetyService` — it provides methods to query the robot's safety
configuration. Specifically, `getPayloadLimits()` returns a `Promise`
with the hard limit value and unit.

</details>

<details>
<summary>Hint 2: Store the API response</summary>

Declare a property on the component to hold the promise result, for example
`apiResponse: Promise<PayloadLimits> | null = null`. Import
`PayloadLimits` from `@universal-robots/contribution-api`. When the button
is pressed, assign the promise to this property.

</details>

<details>
<summary>Hint 3: Display the result in the template</summary>

Use the `async` pipe in the template to unwrap the promise. For example,
`{{ (apiResponse | async)?.hardLimit.value }}` will display the numeric
value once the promise resolves. Add a `<ur-button>` that calls the
method on `(handleClick)`.

</details>
