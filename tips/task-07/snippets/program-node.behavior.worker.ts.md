# my-daemon-program.behavior.worker.ts

## Translated program node label

Import `TranslatedProgramLabelPart` and replace the string-based label
from Task 6 with an array of translated label parts:

```typescript
import { TranslatedProgramLabelPart } from '@universal-robots/contribution-api';
```

```typescript
const createProgramNodeLabel = (node: MyDaemonProgramNode): OptionalPromise<TranslatedProgramLabelPart[]> => {
    const popupTypePart: TranslatedProgramLabelPart = {
        type: 'primary',
        translationKey: 'program.tree.nodes.node-title',
        interpolateParams: {
            titleInfo: node.parameters.popupType,
        },
    };
    const blockingPart: TranslatedProgramLabelPart = {
        type: 'secondary',
        translationKey: node.parameters.blocking
            ? 'program.tree.nodes.blocking'
            : 'program.tree.nodes.non-blocking',
    };
    return [popupTypePart, blockingPart];
};
```
