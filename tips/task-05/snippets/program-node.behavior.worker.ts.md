# my-daemon-program.behavior.worker.ts

## Validation function

Import the required types and constants, then replace the existing `validate`
with an async version that checks whether the Application Node has text set:

```typescript
import { ProgramBehaviorAPI } from '@universal-robots/contribution-api';
import { MyDaemonApplicationNode } from '../my-daemon-application/my-daemon-application.node';
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';
```

```typescript
const validate = async (
    node: MyDaemonProgramNode,
    validationContext: ValidationContext
): Promise<ValidationResponse> => {
    const api = new ProgramBehaviorAPI(self);
    const applicationNode = await api.applicationService.getApplicationNode(
        `${VENDOR_ID}-${URCAP_ID}-my-daemon-application`
    ) as MyDaemonApplicationNode;
    return applicationNode.text ? { isValid: true } : { isValid: false };
};
```
