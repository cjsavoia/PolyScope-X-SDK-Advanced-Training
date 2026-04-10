# app.module.ts

## Import the Preview Dialog component

```typescript
import { PreviewDialogComponent } from './components/my-daemon-program/preview-dialog/preview-dialog.component';
```

## Add to declarations

Add `PreviewDialogComponent` to the `declarations` array alongside the
existing components:

```typescript
declarations: [
    MyDaemonApplicationComponent,
    MyDaemonProgramComponent,
    MyDaemonSmartskillComponent,
    PreviewDialogComponent
],
```

## Bootstrap as a custom element

Inside `ngDoBootstrap()`, register the dialog as a web component:

```typescript
const previewDialogComponent = createCustomElement(PreviewDialogComponent, {injector: this.injector});
customElements.define('urcaps-r-us-my-daemon-preview-dialog', previewDialogComponent);
```
