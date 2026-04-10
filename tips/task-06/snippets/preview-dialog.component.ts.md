# preview-dialog.component.ts

## Type the inputData and add interaction

Update the component to use `PreviewDialogData` and add a button handler
that lets the user toggle the blocking state from within the dialog:

```typescript
import { PreviewDialogData } from './preview-dialog.data';
```

Change the `inputData` type:

```typescript
@Input()
inputData: PreviewDialogData;
```

Add a method to reverse the blocking state:

```typescript
onReverseButtonClick() {
    this.inputData.blocking = !this.inputData.blocking;
    this.outputDataChange.emit(this.inputData);
}
```
