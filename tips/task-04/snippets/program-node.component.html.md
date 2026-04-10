# my-daemon-program.component.html

## Radio group for popup type

Replace the existing `*ngIf` with `@if` and add the radio group and
checkbox inside the component div:

```html
@if (contributedNode) {
<div class="inline-component">
    <p>Chose type of Popup:</p>
    <ur-radio-group
      [value]="this.contributedNode.parameters.popupType"
      (radioChange)="this.contributedNode.parameters.popupType = $event.value; saveNode()"
    >
      @for (option of options; track option) {
        <ur-radio-button [value]="option">
          {{ option }}
        </ur-radio-button>
      }
    </ur-radio-group>
    <ur-checkbox
      [label]="'Blocking?'"
      [checked]="this.contributedNode.parameters.blocking"
      (handleChange)="this.contributedNode.parameters.blocking = $event; saveNode()"
    ></ur-checkbox>
</div>
}
```
