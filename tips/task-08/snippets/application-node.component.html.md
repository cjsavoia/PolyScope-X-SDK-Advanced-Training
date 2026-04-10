# my-daemon-application.component.html

## Button and response display

Add a new section below the existing text input section:

```html
<div class="section">
    <ur-button (handleClick)="onButtonPress()">Get Payload Limits</ur-button>
    <p>Response is: {{ (apiResponse | async)?.hardLimit.value }} {{ (apiResponse | async)?.hardLimit.unit }}</p>
</div>
```
