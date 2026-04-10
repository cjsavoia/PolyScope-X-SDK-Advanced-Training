# my-daemon-application.component.html

## Input field for popup text

Replace the `*ngIf` with `@if` and add the `<ur-dialog-input>` inside the
section div:

```html
@if (applicationNode) {
<div class="component">
    <div class="section">
        <ur-dialog-input
            [type]="'text'"
            [disabled]="false"
            [label]="'Text for popup'"
            [placeholder]="'Enter text here'"
            [value]="applicationNode.text"
            (valueChanged)="onTextChanged($event)"
        ></ur-dialog-input>
    </div>
</div>
}
```
