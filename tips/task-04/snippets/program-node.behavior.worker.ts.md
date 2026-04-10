# my-daemon-program.behavior.worker.ts

## Default parameter values in createProgramNode

Set defaults for the new popup properties:

```typescript
const createProgramNode = (): OptionalPromise<MyDaemonProgramNode> => ({
    type: 'urcaps-r-us-my-daemon-my-daemon-program',
    version: '1.0.0',
    lockChildren: false,
    allowsChildren: false,
    parameters: {
        popupType: 'Info',
        blocking: false,
    },
});
```

## Generate the popup URScript in generateScriptCodeBefore

Retrieve the text from the backend and build the `popup()` call with
conditional flags:

```typescript
const generateScriptCodeBefore = (node: MyDaemonProgramNode): OptionalPromise<ScriptBuilder> => {
    const builder = new ScriptBuilder();
    builder.assign('my_daemon_message', `my_daemon.get_text()`);
    builder.addStatements(
        `popup(my_daemon_message,"Title",${node.parameters.popupType === "Warning" ? "True" : "False"},${node.parameters.popupType === "Error" ? "True" : "False"},${node.parameters.blocking === true ? "True" : "False"})`
    );
    return builder;
};
```

## Simplify the program node label

Replace the advanced translated label with a simple string while you get
the functionality working (translation comes in Task 7):

```typescript
const createProgramNodeLabel = (node: MyDaemonProgramNode): OptionalPromise<string> => 'My Daemon Program';
```
