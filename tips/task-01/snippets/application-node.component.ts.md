# my-daemon-application.component.ts

## Import the XMLRPC client and constants

```typescript
import { XmlRpcClient } from '../xmlrpc/xmlrpc-client';
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';
```

## Declare the client as a class property

```typescript
private xmlrpc: XmlRpcClient;
```

## Initialize the client and test the connection in ngOnChanges

Add this at the end of `ngOnChanges`, after the existing `robotSettings` /
`translateService` block:

```typescript
const url = this.applicationAPI.getContainerContributionURL(
    VENDOR_ID, URCAP_ID, 'my-daemon-backend', 'xmlrpc'
);
this.xmlrpc = new XmlRpcClient(`${location.protocol}//${url}/`);
this.xmlrpc.methodCall('get_text').then(res => console.log(res));
```
