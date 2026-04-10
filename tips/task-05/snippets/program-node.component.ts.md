# my-daemon-program.component.ts

## Open the preview dialog

Add this method to the component class:

```typescript
async openPreviewDialog() {
    await this.presenterAPI.dialogService.openCustomDialog(
        `${VENDOR_ID}-${URCAP_ID}-preview-dialog`, null
    );
}
```
