# preview-dialog.component.ts

## Basic dialog component skeleton

Create this file at
`src/app/components/my-daemon-program/preview-dialog/preview-dialog.component.ts`:

```typescript
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { WebComponentDialogComponent } from '@universal-robots/contribution-api/angular';

@Component({
    selector: 'app-preview-dialog',
    templateUrl: './preview-dialog.component.html',
    styleUrls: ['./preview-dialog.component.scss'],
    standalone: false
})
export class PreviewDialogComponent implements WebComponentDialogComponent, OnInit {
    @Input()
    inputData: unknown;

    @Output()
    outputDataChange = new EventEmitter();

    @Output()
    canSave = new EventEmitter<boolean>();

    constructor() {}

    ngOnInit() {
        this.outputDataChange.emit(this.inputData);
    }
}
```

For the HTML, start simple — you will fill it with real content in Task 6:

```html
<p>preview-dialog works!</p>
```
