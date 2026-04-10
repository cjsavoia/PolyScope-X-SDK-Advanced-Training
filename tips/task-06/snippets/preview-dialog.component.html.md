# preview-dialog.component.html

## Dialog layout with icon, text, and controls

Replace the placeholder HTML with a layout that displays the dialog data:

```html
<div class="preview-dialog">
    <header class="preview-dialog-header">
        <ur-icon [class]="{
            'info-icon': inputData.popupType === 'Info',
            'warning-icon': inputData.popupType === 'Warning',
            'error-icon': inputData.popupType === 'Error'
        }"
        [icon]="inputData.popupType | lowercase" [size]="'small'"></ur-icon>
        <ur-heading [type]="'h1'" [size]="'medium'">Operator Input</ur-heading>
    </header>
    <div class="preview-dialog-content">
        <p>{{inputData.text}}</p>
        <ur-checkbox
            [label]="'Blocking?'"
            [checked]="inputData.blocking === true"
            [disabled]="true"
        ></ur-checkbox>
        <ur-button
            [type]="'filled'"
            (handleClick)="onReverseButtonClick()"
            icon="grid-update"
        >Reverse blocking</ur-button>
    </div>
</div>
```
