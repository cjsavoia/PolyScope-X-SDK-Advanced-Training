# my-daemon-application.component.ts

## The onTextChanged method

Add this method to the component class. It saves the text to the node,
pushes it to the backend via XMLRPC, and persists the node state:

```typescript
onTextChanged($event: string) {
    this.applicationNode.text = ($event && $event.trim() !== '') ? $event : undefined;
    this.xmlrpc.methodCall('set_text', this.applicationNode.text);
    this.saveNode();
}
```

## Sync backend state on reload (in ngOnChanges)

Replace the simple `get_text` test call from Task 1 with logic that
re-syncs the backend if the node already has text saved:

```typescript
if (this.applicationNode?.text) {
    this.xmlrpc.methodCall('set_text', this.applicationNode.text)
        .then(() => this.xmlrpc.methodCall('get_text'))
        .then(res => console.log(res));
} else {
    this.xmlrpc.methodCall('get_text').then(res => console.log(res));
}
```
