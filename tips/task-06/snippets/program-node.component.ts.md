# my-daemon-program.component.ts

## Imports for dialog data and close handling

```typescript
import { PreviewDialogData } from './preview-dialog/preview-dialog.data';
import { CloseReason, GenericDialogOptions } from '@universal-robots/ui-models';
```

## Updated openPreviewDialog with typed data

Replace the Task 5 version that passed `null` with one that sends the
current state and handles the dialog result:

```typescript
async openPreviewDialog() {
    const previewDialogData: PreviewDialogData = {
        text: this.applicationNode.text ?? 'Text for Popup has not been set. Please set it inside the Application Node.',
        popupType: this.contributedNode.parameters.popupType,
        blocking: this.contributedNode.parameters.blocking,
    };

    const dialogOption: GenericDialogOptions = {
        cancelText: 'Stop',
        confirmText: 'Ok',
    };

    const dialogData = await this.presenterAPI.dialogService.openCustomDialog<PreviewDialogData>(
        `${VENDOR_ID}-${URCAP_ID}-preview-dialog`, previewDialogData, dialogOption
    );

    const { reason, returnData } = dialogData;
    if (reason !== CloseReason.CONFIRMED) {
        return;
    }
    if (returnData && Object.keys(returnData).length > 0) {
        this.contributedNode.parameters.blocking = returnData.blocking;
        this.saveNode();
    }
}
```
