# my-daemon-application.behavior.worker.ts

## Preamble script: connect to backend and set text

Import the constants and update `generatePreambleScriptCode` to establish
the XMLRPC connection at URScript execution time:

```typescript
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';
```

```typescript
const generatePreambleScriptCode = async (node: MyDaemonApplicationNode): Promise<ScriptBuilder> => {
    const builder = new ScriptBuilder();
    const url = `servicegateway/${VENDOR_ID}/${URCAP_ID}/my-daemon-backend/xmlrpc`;
    builder.assign('my_daemon', `rpc_factory("xmlrpc", "${location.protocol}//${url}/")`);
    builder.addStatements(`my_daemon.set_text("${node.text}")`);
    return builder;
};
```
