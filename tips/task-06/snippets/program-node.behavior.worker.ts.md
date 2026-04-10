# my-daemon-program.behavior.worker.ts

## Dynamic program node label

Update `createProgramNodeLabel` to reflect the current popup type and
blocking state in the program tree:

```typescript
const createProgramNodeLabel = (node: MyDaemonProgramNode): string => {
    return `PopupType: "${node.parameters.popupType}" - ${node.parameters.blocking === true ? "Execution will halt" : "Execution will continue"}`;
};
```
