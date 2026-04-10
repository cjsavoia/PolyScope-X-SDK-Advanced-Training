# my-daemon-program.component.ts

## Imports

```typescript
import { MyDaemonApplicationNode } from '../my-daemon-application/my-daemon-application.node';
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';
```

## Declare the Application Node property

```typescript
applicationNode: MyDaemonApplicationNode;
```

## Fetch and map the Application Node in ngOnChanges

Change the method to `async` and add the Application Node lookup at the top:

```typescript
async ngOnChanges(changes: SimpleChanges): Promise<void> {
    this.applicationNode = await this.presenterAPI.applicationService.getApplicationNode(
        `${VENDOR_ID}-${URCAP_ID}-my-daemon-application`
    ) as MyDaemonApplicationNode;

    if (this.applicationNode && this.contributedNode) {
        this.contributedNode.parameters.text = this.applicationNode.text ?? 'not set';
        console.log(this.applicationNode.text);
    }

    // ... existing robotSettings handling below ...
}
```
