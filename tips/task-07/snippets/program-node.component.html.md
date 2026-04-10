# my-daemon-program.component.html

## Replace hardcoded strings with translate pipe

Update the template to use translation keys instead of literal strings:

```html
@if (contributedNode) {
<div class="inline-component">
    <p>{{ 'program.tree.nodes.choose-type-of-popup' | translate }}</p>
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
      [label]="'program.tree.nodes.blocking?' | translate"
      [checked]="this.contributedNode.parameters.blocking"
      (handleChange)="this.contributedNode.parameters.blocking = $event; saveNode()"
    ></ur-checkbox>
    <ur-button
        (clicked)="openPreviewDialog()"
        type="cta"
        [disabled]="false"
        icon="cube"
        [active]="false"
    >{{ 'program.tree.nodes.more' | translate }}</ur-button>
</div>
}
```
